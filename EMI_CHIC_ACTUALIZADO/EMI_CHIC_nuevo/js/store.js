// Almacenamiento local (modo entrega / sin backend)
const Store = (() => {
  const K_SERVICES  = "emichic_services_v1";
  const K_BOOKINGS  = "emichic_bookings_v1";
  const K_INVENTORY = "emichic_inventory_v1";
  const K_PAYMENTS  = "emichic_payments_v1";

  const defaultServices = [
    { id: "s1", nombre: "Manicura normal",        categoria: "Uñas",    precio: 5.00,  duracion: 40,  descripcion: "Limpieza, limado, cutícula y esmalte tradicional." },
    { id: "s2", nombre: "Semipermanente",         categoria: "Uñas",    precio: 10.00, duracion: 60,  descripcion: "Esmalte semipermanente con acabado brillante y duradero." },
    { id: "s3", nombre: "Pedicura",               categoria: "Uñas",    precio: 8.00,  duracion: 60,  descripcion: "Cuidado de pies, exfoliación y esmaltado." },
    { id: "s4", nombre: "Alisado",                categoria: "Cabello", precio: 25.00, duracion: 120, descripcion: "Alisado con productos profesionales." },
    { id: "s5", nombre: "Tratamiento capilar",    categoria: "Cabello", precio: 15.00, duracion: 60,  descripcion: "Hidratación y reparación para cabello maltratado." },
    { id: "s6", nombre: "Tinturado",              categoria: "Cabello", precio: 20.00, duracion: 120, descripcion: "Colorimetría y aplicación de tinte." },
    { id: "s7", nombre: "Corte de cabello",       categoria: "Cabello", precio: 7.00,  duracion: 45,  descripcion: "Corte según estilo deseado." }
  ];

  const defaultInventory = [
    { id: "i1", nombre: "Esmalte semipermanente", categoria: "Uñas",    stock: 12, stockMin: 5,  precio: 3.50,  proveedor: "BeautyPro" },
    { id: "i2", nombre: "Acetona",                categoria: "Uñas",    stock: 8,  stockMin: 3,  precio: 1.20,  proveedor: "BeautyPro" },
    { id: "i3", nombre: "Lima de uñas",           categoria: "Uñas",    stock: 25, stockMin: 10, precio: 0.50,  proveedor: "BeautyPro" },
    { id: "i4", nombre: "Tinte capilar",          categoria: "Cabello", stock: 3,  stockMin: 4,  precio: 8.00,  proveedor: "L'Oreal" },
    { id: "i5", nombre: "Shampoo profesional",    categoria: "Cabello", stock: 6,  stockMin: 3,  precio: 12.00, proveedor: "L'Oreal" },
    { id: "i6", nombre: "Mascarilla capilar",     categoria: "Cabello", stock: 4,  stockMin: 2,  precio: 9.50,  proveedor: "L'Oreal" },
    { id: "i7", nombre: "Gel fijador",            categoria: "Cabello", stock: 7,  stockMin: 3,  precio: 5.00,  proveedor: "Kerastase" }
  ];

  const defaultPayments = [
    { id: "p1", cliente: "Maria Lopez",   servicio: "Semipermanente",      monto: 10.00, metodo: "Efectivo",      estado: "Pagado",   fecha: "2026-01-15", nota: "" },
    { id: "p2", cliente: "Ana Torres",    servicio: "Alisado",             monto: 25.00, metodo: "Transferencia", estado: "Pagado",   fecha: "2026-01-16", nota: "" },
    { id: "p3", cliente: "Luisa Vera",    servicio: "Tinturado",           monto: 20.00, metodo: "Efectivo",      estado: "Pendiente",fecha: "2026-01-20", nota: "Abono $10" },
    { id: "p4", cliente: "Carmen Ruiz",   servicio: "Pedicura",            monto: 8.00,  metodo: "Efectivo",      estado: "Pagado",   fecha: "2026-02-01", nota: "" },
    { id: "p5", cliente: "Sofia Mendez",  servicio: "Tratamiento capilar", monto: 15.00, metodo: "Transferencia", estado: "Pagado",   fecha: "2026-02-05", nota: "" },
    { id: "p6", cliente: "Patricia Lima", servicio: "Manicura normal",     monto: 5.00,  metodo: "Efectivo",      estado: "Pagado",   fecha: "2026-02-10", nota: "" }
  ];

  function _read(key, fallback){
    try{ const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch{ return fallback; }
  }
  function _write(key, value){ localStorage.setItem(key, JSON.stringify(value)); }

  function init(){
    if(!localStorage.getItem(K_SERVICES))  _write(K_SERVICES,  defaultServices);
    if(!localStorage.getItem(K_BOOKINGS))  _write(K_BOOKINGS,  []);
    if(!localStorage.getItem(K_INVENTORY)) _write(K_INVENTORY, defaultInventory);
    if(!localStorage.getItem(K_PAYMENTS))  _write(K_PAYMENTS,  defaultPayments);
  }

  function getServices(){ return _read(K_SERVICES, defaultServices); }
  function setServices(s){ _write(K_SERVICES, s); }
  function addService(service){ const s = getServices(); s.unshift(service); setServices(s); }
  function deleteService(id){ setServices(getServices().filter(x => x.id !== id)); }

  function getBookings(){ return _read(K_BOOKINGS, []); }
  function setBookings(b){ _write(K_BOOKINGS, b); }
  function addBooking(booking){ const b = getBookings(); b.unshift(booking); setBookings(b); }
  function clearBookings(){ setBookings([]); }
  function updateBookingStatus(id, estado){
    setBookings(getBookings().map(x => x.id === id ? {...x, estado} : x));
  }

  function getInventory(){ return _read(K_INVENTORY, defaultInventory); }
  function setInventory(i){ _write(K_INVENTORY, i); }
  function addInventoryItem(item){ const i = getInventory(); i.unshift(item); setInventory(i); }
  function updateInventoryItem(id, changes){
    setInventory(getInventory().map(x => x.id === id ? {...x, ...changes} : x));
  }
  function deleteInventoryItem(id){ setInventory(getInventory().filter(x => x.id !== id)); }

  function getPayments(){ return _read(K_PAYMENTS, defaultPayments); }
  function setPayments(p){ _write(K_PAYMENTS, p); }
  function addPayment(payment){ const p = getPayments(); p.unshift(payment); setPayments(p); }
  function updatePaymentStatus(id, estado){
    setPayments(getPayments().map(x => x.id === id ? {...x, estado} : x));
  }
  function deletePayment(id){ setPayments(getPayments().filter(x => x.id !== id)); }

  function exportCSV(rows, header){
    const lines = [header.join(",")];
    for(const r of rows){
      lines.push(header.map(k => `"${String(r[k]??'').replace(/"/g,'""')}"`).join(","));
    }
    return lines.join("\n");
  }
  function exportBookingsCSV(){ return exportCSV(getBookings(), ["nombre","telefono","servicio","fecha","hora","estado","notas","creado_en"]); }
  function exportPaymentsCSV(){ return exportCSV(getPayments(), ["cliente","servicio","monto","metodo","estado","fecha","nota"]); }
  function exportInventoryCSV(){ return exportCSV(getInventory(), ["nombre","categoria","stock","stockMin","precio","proveedor"]); }

  function getStats(){
    const bookings = getBookings();
    const payments = getPayments();
    const services = getServices();
    const inventory = getInventory();

    const pagados = payments.filter(p=>p.estado==="Pagado");
    const totalIngresos = pagados.reduce((s,p)=>s+Number(p.monto),0);
    const totalPendiente = payments.filter(p=>p.estado==="Pendiente").reduce((s,p)=>s+Number(p.monto),0);

    const ventasPorServicio = {};
    payments.forEach(p => {
      ventasPorServicio[p.servicio] = (ventasPorServicio[p.servicio]||0) + Number(p.monto);
    });

    const metodos = {};
    payments.forEach(p => { metodos[p.metodo] = (metodos[p.metodo]||0) + Number(p.monto); });

    const stockBajo = inventory.filter(i => Number(i.stock) <= Number(i.stockMin));

    return {
      totalIngresos, totalPendiente,
      ventasPorServicio, metodos, stockBajo,
      totalBookings: bookings.length,
      totalServices: services.length,
      totalPayments: payments.length
    };
  }

  init();
  return {
    getServices, addService, deleteService,
    getBookings, addBooking, clearBookings, updateBookingStatus,
    getInventory, addInventoryItem, updateInventoryItem, deleteInventoryItem,
    getPayments, addPayment, updatePaymentStatus, deletePayment,
    exportBookingsCSV, exportPaymentsCSV, exportInventoryCSV,
    getStats
  };
})();
