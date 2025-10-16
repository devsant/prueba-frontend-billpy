const ClientForm = ({ client, setClient }) => {
  return (
    <form className="client-form">
      <div>
        <label htmlFor="name">Razon Social:</label>
        <input
          type="text"
          id="name"
          name="name"
          onChange={(e) => setClient({ ...client, name: e.target.value })}
        />
      </div>
      <div>
        <label htmlFor="ruc">RUC:</label>
        <input
          type="email"
          id="ruc"
          name="ruc"
          onChange={(e) => setClient({ ...client, ruc: e.target.value })}
        />
      </div>
    </form>
  );
};

export default ClientForm;
