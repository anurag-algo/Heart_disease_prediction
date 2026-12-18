# 1. Use lightweight Python base image
FROM python:3.12-slim

# 2. Set working directory inside the container
WORKDIR /app

# 3. Copy requirements file
COPY requirements.txt .

# 4. Install dependencies
RUN pip install --no-cache-dir --upgrade pip && \
pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of the application code
COPY app/ ./app/

# 6. Copy trained ML model artifacts
COPY models/ ./models/

# 7. Expose the port FastAPI will run on
EXPOSE 10000

#8. Start the FastAPI server using uvicorn
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-10000}"]