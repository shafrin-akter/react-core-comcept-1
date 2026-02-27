// {
//     "userId": 2,
//     "id": 11,
//     "title": "et ea vero quia laudantium autem",
//     "body": "delectus reiciendis molestiae occaecati non minima eveniet qui voluptatibus\naccusamus in eum beatae sit\nvel qui neque voluptates ut commodi qui incidunt\nut animi commodi"
// }

export default function Post({ postData }) {
  const { title, body } = postData;
  console.log(postData);
  return (
    <div className="card">
      <h4>{title}</h4>
      <p>{body}</p>
    </div>
  );
}
