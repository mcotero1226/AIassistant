import { Button } from "antd";
import { ModalAssistant } from "../components/modal-assistant";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

type ListAsisdee = {
  id: number;
  name: string;
  language: string;
  tone: string;
};

const Attendeelist = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchAttende = async () => {
    const res = await fetch("http://localhost:3001/assistants");
    return res.json();
  };

  const { isLoading, data: attende, isError, error } = useQuery({
    queryKey: ["assistants"],
    queryFn: fetchAttende,
    retry: 2,
  });

  if (isLoading) return <p>loading...</p>;
  if (isError) return <p>error: {(error as Error).message}</p>;

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Asistentes IA</h1>
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          Creación
        </Button>
      </div>

      <div className="space-y-4">
        {attende?.map((i: ListAsisdee) => (
          <div
            key={i.id}
            className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition hover:shadow-md"
          >
            {/* Info */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {i.name}
              </h2>
              <p className="text-sm text-gray-500">
                {i.language} · {i.tone}
              </p>
            </div>

            <div className="flex gap-3">
              <Button>Ver</Button>
              <Button type="default">Editar</Button>
            </div>
          </div>
        ))}
      </div>

      <ModalAssistant
        handleCancel={() => setIsModalOpen(false)}
        handleOk={() => setIsModalOpen(false)}
        isModalOpen={isModalOpen}
      />
    </div>
  );
};

export { Attendeelist };
