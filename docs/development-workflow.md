# Kubernetes Mastery Development Workflow

## Application Flow

```text
React + Vite
  | /api
  v
FastAPI
  | PostgreSQL connection
  v
127.0.0.1:15432
  | kubectl port-forward
  v
PostgreSQL Service
  |
  v
PostgreSQL Pod
Development Startup Order
Start the development environment in this order:

Verify PostgreSQL.

Start the PostgreSQL port-forward.

Start FastAPI.

Start React + Vite.

Verify the backend.

Verify PostgreSQL connectivity.

Run frontend validation.

PostgreSQL Verification
kubectl get pods -n kubernetes-mastery
kubectl get service postgresql -n kubernetes-mastery
PostgreSQL Port-Forward
kubectl port-forward -n kubernetes-mastery service/postgresql 15432:5432
FastAPI
cd ~/Kubernetes-Mastery/backend
source .venv/bin/activate
uvicorn app.main:app --host 127.0.0.1 --port 8000
Verify:
curl [http://127.0.0.1:8000/health](http://127.0.0.1:8000/health)
curl [http://127.0.0.1:8000/health/database](http://127.0.0.1:8000/health/database)
React + Vite
cd ~/Kubernetes-Mastery/frontend
npm run dev
Validate:
npm run lint
npm run build
Git Workflow
Before committing:
git status
git diff
git diff --check
After verification:
git add docs/development-workflow.md
git commit -m "docs: establish development workflow"
git push origin main
Finally verify:
git status
git log -1 --oneline
The working tree should be clean after the push.
