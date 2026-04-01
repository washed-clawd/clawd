# Clawd Operator

Kubernetes operator built with [Kubebuilder](https://book.kubebuilder.io/) that reconciles `ClawdAgent` custom resources into running OpenClaw pods.

## Status

🚧 **Skeleton** — The CRD is defined, RBAC is in place. The controller reconciliation loop needs real implementation.

## Architecture

```
clawd-operator
├── controllers/
│   └── clawdagent_controller.go   # Main reconciliation loop
├── api/
│   └── v1alpha1/
│       ├── clawdagent_types.go    # Go type definitions
│       └── groupversion_info.go
└── main.go                        # Operator entry point
```

## What the Operator Does (when implemented)

1. **Watch** `ClawdAgent` resources across all namespaces
2. **Create** a dedicated namespace: `clawd-agent-{agentId}`
3. **Deploy** OpenClaw runtime pod with:
   - Telegram bot token injected from referenced secret
   - Skill bundles mounted as ConfigMaps
   - Resource quotas based on tier
   - NetworkPolicy for isolation
4. **Update** `ClawdAgent.status` with pod name, IP, phase
5. **Handle** phase transitions: RUNNING → SLEEPING (scale pod to 0), TERMINATED → cleanup
6. **Reconcile** on pod failure: restart with backoff

## Tier Resource Allocation

| Tier       | CPU   | Memory | Max skills |
|------------|-------|--------|------------|
| free       | 100m  | 128Mi  | 3          |
| starter    | 250m  | 256Mi  | 10         |
| pro        | 500m  | 512Mi  | unlimited  |
| power      | 1000m | 1Gi    | unlimited  |
| enterprise | 2000m | 2Gi    | unlimited  |

## Local Development

```bash
# Install Kubebuilder
curl -L -o kubebuilder "https://go.kubebuilder.io/dl/latest/$(go env GOOS)/$(go env GOARCH)"
chmod +x kubebuilder && sudo mv kubebuilder /usr/local/bin/

# Init project (already done)
kubebuilder init --domain clawd.io --repo github.com/washed-clawd/clawd/operator

# Generate controller
kubebuilder create api --group clawd --version v1alpha1 --kind ClawdAgent

# Install CRDs
kubectl apply -f ../k8s/crd-clawdagent.yaml

# Run operator locally
make run
```

## Next Steps for Full Implementation

1. Initialize Kubebuilder project: `kubebuilder init --domain clawd.io`
2. Implement `Reconcile()` in `controllers/clawdagent_controller.go`
3. Add finalizer for cleanup on deletion
4. Implement pod template generation with tier-based resource limits
5. Add leader election for HA operator deployment
6. Implement skill hot-reload via SIGHUP/rolling update
