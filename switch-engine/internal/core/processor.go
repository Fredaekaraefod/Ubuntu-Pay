package switch_core

import (
	"context"
	"encoding/json"
	"fmt"
	"log"
	"time"

	"github.com/google/uuid"
	"github.com/ubuntupay/switch-engine/internal/models"
)

// TransactionRequest represents the incoming API payload
type TransactionRequest struct {
	Amount   float64                `json:"amount"`
	Currency string                 `json:"currency"`
	Source   string                 `json:"source_account"`
	Target   string                 `json:"target_account"`
	Type     models.TransactionType `json:"type"`
}

// TransactionProcessor handles the orchestration of a payment
type TransactionProcessor struct {
	// dependencies like ledger db, kafka producer, redis would go here
	// mock dependencies for the sake of the architectural example
}

func NewTransactionProcessor() *TransactionProcessor {
	return &TransactionProcessor{}
}

func (tp *TransactionProcessor) Process(ctx context.Context, req TransactionRequest) (*models.Transaction, error) {
	// 1. Initialize Transaction (ACID write to ledger as PENDING)
	tx := &models.Transaction{
		ID:        uuid.New(),
		Amount:    req.Amount,
		Currency:  req.Currency,
		Source:    req.Source,
		Target:    req.Target,
		Type:      req.Type,
		Status:    models.StatusPending,
		Reference: fmt.Sprintf("TXN-%d", time.Now().UnixNano()),
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}

	log.Printf("[Switch] Received txn: %s. Amount: %.2f %s", tx.ID, tx.Amount, tx.Currency)

	// 2. Fraud Check (Async via Kafka or Sync Cache check)
	// In reality, this would check Redis for velocity, ML model for anomaly
	isFraud, err := tp.MockFraudCheck(ctx, tx)
	if err != nil || isFraud {
		tx.Status = models.StatusFraudBlock
		tp.UpdateLedger(ctx, tx)
		return tx, fmt.Errorf("transaction blocked by fraud engine")
	}

	tx.Status = models.StatusProcessing
	tp.UpdateLedger(ctx, tx)

	// 3. Route to specific handler (Interoperability Layer)
	err = tp.RouteTransaction(ctx, tx)
	if err != nil {
		tx.Status = models.StatusFailed
		tp.UpdateLedger(ctx, tx)
		return tx, fmt.Errorf("routing failed: %v", err)
	}

	// 4. Finalize
	tx.Status = models.StatusCompleted
	tx.UpdatedAt = time.Now()
	tp.UpdateLedger(ctx, tx)

	log.Printf("[Switch] Txn %s completed successfully.", tx.ID)

	return tx, nil
}

// MockFraudCheck simulates an integration with the Python Fraud Engine via Kafka
func (tp *TransactionProcessor) MockFraudCheck(ctx context.Context, tx *models.Transaction) (bool, error) {
	// Send to kafka topic "txn-fraud-check"
	// Wait for response or just do a quick redis velocity limit check here
	if tx.Amount > 1000000 {
		log.Printf("[Fraud] Txn %s blocked: Exceeds velocity limits", tx.ID)
		return true, nil
	}
	return false, nil
}

// RouteTransaction abstracts the messiness of Telcos and Banks
func (tp *TransactionProcessor) RouteTransaction(ctx context.Context, tx *models.Transaction) error {
	switch tx.Type {
	case models.TypeA2A:
		log.Printf("[Router] Routing A2A payment via NIBSS/PayShap...")
		// Http call to bank API. If fail, drop into Kafka for retry.
		time.Sleep(100 * time.Millisecond) // mock latency
	case models.TypeUSSD:
		log.Printf("[Router] Routing USSD session fulfillment...")
	case models.TypeCard:
		log.Printf("[Router] Routing ISO8583 message to Mastercard/Visa...")
	case models.TypeAgent:
		log.Printf("[Router] Agent Cash-In. Updating internal ledger instantly...")
	}
	return nil
}

// UpdateLedger writes state to CockroachDB/Postgres
func (tp *TransactionProcessor) UpdateLedger(ctx context.Context, tx *models.Transaction) {
	// UPDATE transactions SET status=$1 WHERE id=$2
	log.Printf("[Ledger] Txn %s status updated to %s", tx.ID, tx.Status)
}
