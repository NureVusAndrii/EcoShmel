from locust import HttpUser, task, between
import random

class EcoShmelUser(HttpUser):
    wait_time = between(0.2, 1.0)

    @task(2)
    def login(self):
        self.client.post("/api/auth/login", json={
            "email": "irishardron@gmail.com",
            "password": "20144102"
        })

#     @task(2)
#     def sensors(self):
#         self.client.get("/api/instance")
#
#     @task(2)
#     def alerts(self):
#         self.client.get("/api/sensors/69fe01baf31bb59df4498f5a")
#
#     @task(2)
#     def ingest_reading(self):
#         self.client.post("/api/readings/ingest", json={
#             "sensorUid": "SENSOR-001",
#             "value": round(random.uniform(0, 20)),
#             "unit": "C"
#         })
