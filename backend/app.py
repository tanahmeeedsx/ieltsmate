from fastapi import FastAPI

app = FastAPI(title="IELTSMate API")


@app.get("/")
def root():
    return {"message": "Welcome to IELTSMate!"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
