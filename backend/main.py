import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import auth, user, resume, jobs, applications, settings

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Stitch Job Website API")

# Origins are handled by regex in the middleware for production flexibility

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://resume-scorer-topaz.vercel.app",
        "http://localhost:3000",
    ],
    allow_origin_regex="https://.*",  # Allow all HTTPS origins safely
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(user.router)
app.include_router(resume.router)
app.include_router(jobs.router)
app.include_router(applications.router)
app.include_router(settings.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Stitch API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

