from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models, database
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from pydantic import BaseModel
import datetime

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SetBase(BaseModel):
    exercise_id: int
    reps: int
    weight: int
    rest_time_seconds: int = 60
    is_completed: bool = False

class SetCreate(SetBase):
    pass

class SetOut(SetBase):
    id: int
    workout_id: int
    class Config:
        orm_mode = True

class WorkoutCreate(BaseModel):
    user_id: int
    notes: str = None

class WorkoutOut(BaseModel):
    id: int
    user_id: int
    start_time: datetime.datetime
    end_time: datetime.datetime | None = None
    notes: str | None = None
    sets: List[SetOut] = []
    class Config:
        orm_mode = True

class ExerciseOut(BaseModel):
    id: int
    name: str
    muscle_group: str
    video_url: str | None = None
    class Config:
        orm_mode = True

@app.get("/exercises/", response_model=List[ExerciseOut])
def read_exercises(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    exercises = db.query(models.Exercise).offset(skip).limit(limit).all()
    if not exercises:
        seed_exercises = [
            models.Exercise(name="Bench Press", muscle_group="Chest", video_url="placeholder.mp4"),
            models.Exercise(name="Squat", muscle_group="Legs", video_url="placeholder.mp4"),
            models.Exercise(name="Deadlift", muscle_group="Back", video_url="placeholder.mp4"),
            models.Exercise(name="Bicep Curl", muscle_group="Arms", video_url="placeholder.mp4"),
        ]
        db.add_all(seed_exercises)
        db.commit()
        exercises = db.query(models.Exercise).all()
        if not db.query(models.User).first():
            db.add(models.User(username="demo_user"))
            db.commit()
    return exercises

@app.post("/workouts/", response_model=WorkoutOut)
def create_workout(workout: WorkoutCreate, db: Session = Depends(database.get_db)):
    db_workout = models.Workout(**workout.dict())
    db.add(db_workout)
    db.commit()
    db.refresh(db_workout)
    return db_workout

@app.get("/workouts/{workout_id}", response_model=WorkoutOut)
def get_workout(workout_id: int, db: Session = Depends(database.get_db)):
    db_workout = db.query(models.Workout).filter(models.Workout.id == workout_id).first()
    if db_workout is None:
        raise HTTPException(status_code=404, detail="Workout not found")
    return db_workout

@app.post("/workouts/{workout_id}/sets/", response_model=SetOut)
def create_set_for_workout(workout_id: int, set_data: SetCreate, db: Session = Depends(database.get_db)):
    db_set = models.Set(**set_data.dict(), workout_id=workout_id)
    db.add(db_set)
    db.commit()
    db.refresh(db_set)
    return db_set

@app.put("/sets/{set_id}/complete", response_model=SetOut)
def complete_set(set_id: int, db: Session = Depends(database.get_db)):
    db_set = db.query(models.Set).filter(models.Set.id == set_id).first()
    if db_set is None:
        raise HTTPException(status_code=404, detail="Set not found")
    db_set.is_completed = True
    db.commit()
    db.refresh(db_set)
    return db_set
