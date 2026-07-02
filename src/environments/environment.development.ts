const urlBase = 'http://laptop-qrq5ebm5.local:8080/api'
export const environment = {
    production: false,
    urlUsuario: `${urlBase}/usuario`,
    urlTicket: `${urlBase}/ticket`,
    urlTicketCreador: `${urlBase}/ticket/creador`,
    urlTicketAsignado: `${urlBase}/ticket/asignado`,
    urlPrioridad: `${urlBase}/catalogo/prioridad`,
    urlRoles: `${urlBase}/catalogo/rol`,
    urlEstadoTicket: `${urlBase}/catalogo/estado`,
    urlCategoria: `${urlBase}/catalogo/categoria`,
    urlAuth: `${urlBase}/auth/login`
};
