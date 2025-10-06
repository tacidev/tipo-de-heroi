// Classe que representa um herói de aventura
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    // Define o tipo de ataque conforme o tipo do herói
    switch (this.tipo) {
      case 'mago':
        ataque = 'magia';
        break;
      case 'guerreiro':
        ataque = 'espada';
        break;
      case 'monge':
        ataque = 'artes marciais';
        break;
      case 'ninja':
        ataque = 'shuriken';
        break;
      default:
        ataque = 'um ataque genérico';
    }

    // Exibe a mensagem final
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

const heroi1 = new Heroi('Arthus', 30, 'guerreiro');
const heroi2 = new Heroi('Merlina', 120, 'mago');
const heroi3 = new Heroi('Kenshin', 25, 'ninja');
const heroi4 = new Heroi('Lao', 40, 'monge');
const heroi5 = new Heroi('Thor', 28, 'bruxo');

heroi1.atacar(); 
heroi2.atacar(); 
heroi3.atacar(); 
heroi4.atacar(); 
heroi5.atacar();