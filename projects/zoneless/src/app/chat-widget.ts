/**
 * «Librería de terceros» (un chat de soporte): revisa cada 100 ms si hay mensajes nuevos. No toca ningún dato de la
 * app de Angular. Si se inicia desde código de Angular, con zone.js sus timers quedan dentro de la zona.
 */
export const iniciarChat = (): (() => void) => {
  let noLeidos = 0;
  const revisar = async (): Promise<void> => {
    const nuevos = await Promise.resolve(0); // «petición» simulada
    noLeidos += nuevos;
  };
  const id = setInterval(() => void revisar(), 100);
  return () => clearInterval(id);
};
