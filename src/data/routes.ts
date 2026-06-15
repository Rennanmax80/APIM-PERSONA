
export const routesData = [
  {
    id: 1,
    method: 'GET',
    path: '/api/clientes',
    upstream: 'cliente-service',
    environment: 'PROD',
    requests: 12450,
    status: 'Ativa',
  },
  {
    id: 2,
    method: 'POST',
    path: '/api/notas',
    upstream: 'sap-nfe',
    environment: 'QA',
    requests: 843,
    status: 'Ativa',
  },
  {
    id: 3,
    method: 'PATCH',
    path: '/api/ariba/pr',
    upstream: 'ariba-service',
    environment: 'DEV',
    requests: 5112,
    status: 'Inativa',
  },
  {
    id: 4,
    method: 'DELETE',
    path: '/api/usuarios',
    upstream: 'auth-service',
    environment: 'HML',
    requests: 350,
    status: 'Ativa',
  },
]

