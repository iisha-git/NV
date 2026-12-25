# ============================================================
# NyayVivek-ML - FastAPI retrieval service
# PyMuPDF + Tesseract OCR + all-MiniLM-L6-v2 embeddings + FAISS
# ============================================================
FROM python:3.11-slim-bookworm

# System dependencies:
#   tesseract-ocr + eng  OCR for scanned PDFs
#   libgomp1             OpenMP runtime required by faiss-cpu
#   poppler-utils        PDF utilities used alongside PyMuPDF
RUN apt-get update && apt-get install -y --no-install-recommends \
    tesseract-ocr \
    tesseract-ocr-eng \
    libgomp1 \
    poppler-utils \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# CPU-only PyTorch, installed before the rest so pip does not pull the default
# CUDA build (about 2.5 GB of libraries this service never uses).
RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu torch

# Python dependencies, copied first to keep layer caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Application source plus the tracked ML assets
# (temp1.xlsx, case_embeddings.npy, legal_cases.index)
COPY . .

EXPOSE 8000

# Shell form so ${PORT} resolves at runtime: Railway injects PORT,
# docker-compose sets PORT=8000.
CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}
