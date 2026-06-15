export const auditData = [
  {
    id: 1,
    user: 'Rennan Maxwell',
    action: 'Criou rota',
    resource: '/api/clientes',
    environment: 'PROD',
    details: 'Nova rota criada para integração SAP',
    ip: '192.168.1.10',
  },
  {
    id: 2,
    user: 'Maria Silva',
    action: 'Editou rota',
    resource: '/api/notas',
    environment: 'QA',
    details: 'Alteração timeout para 60s',
    ip: '192.168.1.25',
  },
  {
    id: 3,
    user: 'João Souza',
    action: 'Removeu usuário',
    resource: 'Carlos Silva',
    environment: 'PROD',
    details: 'Usuário desativado',
    ip: '192.168.1.50',
  },
]
