export default function Show({ data }) {
  return (
    <>
      {data.map((item, index) => (
        <p key={index}>
          {item.imie} {item.nazwisko}
        </p>
      ))}
    </>
  );
}
