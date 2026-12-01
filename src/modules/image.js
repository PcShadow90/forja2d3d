// Operações de pixels puramente locais: não fazem upload nem usam modelos.
export function aplicarGrayscale(imageData) {
  const dados = imageData.data;
  for (let indice = 0; indice < dados.length; indice += 4) {
    const luminancia = Math.round((0.2126 * dados[indice]) + (0.7152 * dados[indice + 1]) + (0.0722 * dados[indice + 2]));
    dados[indice] = luminancia;
    dados[indice + 1] = luminancia;
    dados[indice + 2] = luminancia;
  }
  return imageData;
}

export function aplicarThreshold(imageData, limiar = 128) {
  const dados = imageData.data;
  for (let indice = 0; indice < dados.length; indice += 4) {
    const valor = dados[indice] >= limiar ? 255 : 0;
    dados[indice] = valor;
    dados[indice + 1] = valor;
    dados[indice + 2] = valor;
  }
  return imageData;
}
