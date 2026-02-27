export default function User({ person }) {
  const { name, username, email } = person;
  // console.log(person);
  return (
    <div className="card">
      <h3>
        Name:
        <small style={{ fontSize: "14px", fontWeight: "400" }}> {name}</small>
      </h3>
      <h3>
        User Name:
        <small style={{ fontSize: "14px", fontWeight: "400" }}>
          {" "}
          {username}
        </small>
      </h3>
      <h3>
        Email:
        <small style={{ fontSize: "14px", fontWeight: "400" }}> {email}</small>
      </h3>
    </div>
  );
}
