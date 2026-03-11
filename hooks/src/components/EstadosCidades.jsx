import { useEffect, useState } from "react";

function EstadosCidades() {
  const [estados, setEstados] = useState([]);
  const [estadoSelecionado, setEstadoSelecionado] = useState("default");

  const [cidades, setCidades] = useState([]);
  const [cidadeSelecionada, setCidadeSelecionada] = useState("default");

  const [cidadeInfo, setCidadeInfo] = useState(null);


  useEffect(() => {
    async function carregarEstados() {
      const res = await fetch(
        "https://servicodados.ibge.gov.br/api/v1/localidades/estados"
      );
      const data = await res.json();
      setEstados(data);
    }

    carregarEstados();
  }, []);
 
  useEffect(() => {
    if (estadoSelecionado === "default") return;

    async function carregarCidades() {
      const res = await fetch(
        `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estadoSelecionado}/municipios`
      );
      const data = await res.json();
      setCidades(data);
      setCidadeSelecionada("default");
      setCidadeInfo(null);
    }

    carregarCidades();
  }, [estadoSelecionado]);

  function verMais() {
    if (cidadeSelecionada === "default") return;

    const cidade = cidades.find((c) => c.id == cidadeSelecionada);
    setCidadeInfo(cidade);
  }

  return (
    <div>
      <h1>Dados IBGE</h1>

      <h2>Escolha seu estado</h2>

      <select
        value={estadoSelecionado}
        onChange={(e) => setEstadoSelecionado(e.target.value)}
      >
        <option value="default">Escolha seu estado</option>

        {estados.map((estado) => (
          <option key={estado.id} value={estado.sigla}>
            {estado.nome}
          </option>
        ))}
      </select>

      {estadoSelecionado !== "default" && (
        <>
          <h2>Escolha a cidade</h2>

          <select
            value={cidadeSelecionada}
            onChange={(e) => setCidadeSelecionada(e.target.value)}
          >
            <option value="default">Escolha a cidade</option>

            {cidades.map((cidade) => (
              <option key={cidade.id} value={cidade.id}>
                {cidade.nome}
              </option>
            ))}
          </select>

          <button onClick={verMais}>Ver mais</button>
        </>
      )}

      {cidadeInfo && (
        <pre>
{`Região: ${cidadeInfo.nome}
Microregião: ${cidadeInfo.microrregiao.nome}
Mesorregião: ${cidadeInfo.microrregiao.mesorregiao.nome}`}
        </pre>
      )}
    </div>
  );
}

export default EstadosCidades;