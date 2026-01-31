import { useUser } from "./UserContext";

const Content = () => {
  const { data, loading } = useUser();

  if (loading) return <p>Carregando...</p>;

  if (!data) return null;

  return <div>{data.preferencias.qualidade}</div>;
};

export default Content;
