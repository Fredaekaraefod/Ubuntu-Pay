package main

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ubuntupay/switch-engine/internal/core"
	"github.com/ubuntupay/switch-engine/internal/models"
)

func main() {
	r := gin.Default()

	// Initialize the core transaction processor
	processor := switch_core.NewTransactionProcessor()

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status": "UP",
			"node":   "switch-alpha-1",
		})
	})

	// Unified Payment Intake Endpoint
	// Handles API requests from Web, App, and Agent POS
	r.POST("/api/v1/transaction", func(c *gin.Context) {
		var req switch_core.TransactionRequest
		if err := c.ShouldBindJSON(&req); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		// Process the payment (Card, A2A, USSD, Wallet)
		tx, err := processor.Process(c.Request.Context(), req)

		if err != nil {
			if tx != nil && tx.Status == models.StatusFraudBlock {
				c.JSON(http.StatusForbidden, gin.H{
					"error":          "transaction blocked due to compliance/fraud policy",
					"transaction_id": tx.ID,
				})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		c.JSON(http.StatusAccepted, gin.H{
			"message":        "Transaction successfully routed and processed",
			"transaction":    tx,
			"switch_latency": "12ms", // Mocked metrics
		})
	})

	log.Println("UbuntuPay core switch engine starting on port 8080...")
	log.Fatal(r.Run(":8080"))
}
