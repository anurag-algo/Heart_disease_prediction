
from typing import Literal
from pydantic import BaseModel, Field, ConfigDict


class PatientInput(BaseModel):

    model_config = ConfigDict(extra="forbid")

    age: int = Field(ge=18, le=100)

    sex: Literal["M", "F"]

    chest_pain: Literal["ATA", "NAP", "TA", "ASY"]

    resting_bp: int = Field(ge=80, le=200)

    cholesterol: int = Field(ge=100, le=600)

    fasting_bs: Literal[0, 1]

    resting_ecg: Literal["Normal", "ST", "LVH"]

    max_hr: int = Field(ge=60, le=220)

    exercise_angina: Literal["Y", "N"]

    oldpeak: float = Field(ge=0.0, le=6.0)

    st_slope: Literal["Up", "Flat", "Down"]
