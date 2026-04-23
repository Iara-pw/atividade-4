export async function buscarLivros(termo: string) {
  try {
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
        termo,
      )}&maxResults=10`,
    );

    const data = await response.json();

    return data.items || [];
  } catch (error) {
    console.log("Erro:", error);
    return [];
  }
}
