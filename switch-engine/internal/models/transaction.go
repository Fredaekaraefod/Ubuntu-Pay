package models

import (
	"time"

	"github.com/google/uuid"
)

type TransactionStatus string

const (
	StatusPending    TransactionStatus = "PENDING"
	StatusProcessing TransactionStatus = "PROCESSING"
	StatusCompleted  TransactionStatus = "COMPLETED"
	StatusFailed     TransactionStatus = "FAILED"
	StatusFraudBlock TransactionStatus = "FRAUD_BLOCKED"
)

type TransactionType string

const (
	TypeA2A    TransactionType = "ACCOUNT_TO_ACCOUNT"
	TypeUSSD   TransactionType = "USSD_PAYMENT"
	TypeCard   TransactionType = "CARD_PAYMENT"
	TypeAgent  TransactionType = "AGENT_CASH_IN"
)

type Transaction struct {
	ID        uuid.UUID         `json:"id"`
	Amount    float64           `json:"amount"`
	Currency  string            `json:"currency"`
	Source    string            `json:"source_account"`
	Target    string            `json:"target_account"`
	Type      TransactionType   `json:"type"`
	Status    TransactionStatus `json:"status"`
	Reference string            `json:"reference"`
	CreatedAt time.Time         `json:"created_at"`
	UpdatedAt time.Time         `json:"updated_at"`
}
