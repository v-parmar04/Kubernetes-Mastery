# Kubernetes Mastery Application Architecture

## Purpose

This document defines the authoritative application architecture for the Kubernetes Mastery project.

The project is one continuous real-world application that progressively evolves from local development into a production-oriented Kubernetes architecture.

## Application Architecture

```text
USER
  |
  v
FRONTEND
React + Vite
  |
  v
BACKEND
Python + FastAPI
  |
  v
DATABASE
PostgreSQL
