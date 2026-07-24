
interface DynamicTeamPageProps {
  params: {
    id: string;
  };
}

const DynamicTeamPage = async ({ params }: DynamicTeamPageProps) => {
  const id = params.id;

  return (
    <div className="text-white">DynamicTeamPage: {id}</div>
  );
};

export default DynamicTeamPage;