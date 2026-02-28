import json
import logging
from kafka import KafkaConsumer, KafkaProducer
import time
import random

logging.basicConfig(level=logging.INFO, format='%(asctime)s - [Fraud Engine] - %(message)s')

# Mock models for Anomaly Detection (Trained on African localized vectors)
def predict_fraud_probability(amount, source_account, target_account, txn_type):
    # Rule based triggers
    if amount > 5000000:
        return 0.99  # Absolute block threshold
        
    # ML Mock
    # Models trained on common local frauds: fake bank alerts, bulk agent cico washing, etc.
    score = random.uniform(0.01, 0.40)
    
    # Specific edge case: Late night massive transfers
    hour = time.localtime().tm_hour
    if hour >= 23 or hour <= 4:
        score += 0.30
        
    return score

def start_fraud_listener():
    logging.info("Starting Anti-Fraud ML Engine for UbuntuPay...")
    
    # In production, this would connect to the Kafka broker configured in docker-compose
    # consumer = KafkaConsumer('ubuntu-pay-transactions', bootstrap_servers='kafka:29092')
    # producer = KafkaProducer(bootstrap_servers='kafka:29092')
    
    logging.info("Listening for transaction stream from Switch Engine...")
    
    # Mock loop simulating incoming stream
    while True:
        # Simulate receiving a message
        time.sleep(5)
        mock_msg = {
            "txn_id": "uuid-1234",
            "amount": float(random.randint(100, 100000)),
            "source_account": "NGN_123",
            "target_account": "KEN_999",
            "type": "ACCOUNT_TO_ACCOUNT"
        }
        
        logging.info(f"Analyzing Txn: {mock_msg['txn_id']} | Amount: {mock_msg['amount']}")
        
        score = predict_fraud_probability(
            mock_msg['amount'], 
            mock_msg['source_account'],
            mock_msg['target_account'],
            mock_msg['type']
        )
        
        logging.info(f"Risk Score: {score:.2f}")
        
        if score > 0.85:
            logging.warning(f"BLOCK ACTION INITIATED -> High Risk Txn ID: {mock_msg['txn_id']}")
            # producer.send('ubuntu-pay-fraud-alerts', json.dumps({"txn_id": mock_msg['txn_id'], "action": "BLOCK"}))
        else:
            logging.info(f"CLEARED -> Txn ID: {mock_msg['txn_id']} is safe.")
            # producer.send('ubuntu-pay-fraud-alerts', json.dumps({"txn_id": mock_msg['txn_id'], "action": "ALLOW"}))

if __name__ == "__main__":
    start_fraud_listener()
