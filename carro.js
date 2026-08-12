// Classe base que representa um veÃ­culo genÃ©rico
class Veiculo {
    // Construtor da classe Veiculo recebe marca e modelo
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    // MÃ©todo para ligar o veÃ­culo
    ligar() {
        console.log(`${this.marca} ${this.modelo} foi ligado.`);
    }

    // MÃ©todo para desligar o veÃ­culo
    desligar() {
        console.log(`${this.marca} ${this.modelo} foi desligado.`);
    }
}

// Classe Carro herda de Veiculo
class Carro extends Veiculo {
    // Construtor da classe Carro recebe marca, modelo e quilometroRodado
    constructor(marca, modelo, quilometroRodado) {
        // Chama o construtor da classe pai (Veiculo)
        super(marca, modelo);
        this.quilometroRodado = quilometroRodado;
    }

    // MÃ©todo para medir quilometroRodado
    carregar(quilometroRodado) {
        // Verifica se a velocidade informado Ã© maior que zero
        if (quilometroRodado <= 0) {
            console.log("O quilometro Rodado deve ser maior que zero.");
            return;
        }

        // Verifica se a velocidade informado Ã© maior que 30000
        if (quilometroRodado > 30000) {
            console.log("O quilometro Rodado deve ser menor ou igual a 30000.");
            return;
        }

        // Atualiza o quilometroRodado do carro
        this.quilometroRodado = quilometroRodado;
        console.log(`O ${this.marca} ${this.modelo} agora tem ${this.quilometroRodado} km rodados.`);
    }
}

// Criando um objeto da classe Carro
const carro = new Carro("Fiat Uno", "Econimic", 30000);

// Testando os atributos do objeto criado
console.log(`Marca: ${carro.marca}`);
console.log(`Modelo: ${carro.modelo}`);
console.log(`Quilometro Rodado: ${carro.quilometroRodado} km`);

// Testando os mÃ©todos da classe
carro.ligar();
carro.carregar(20000);
carro.carregar(35000);
carro.desligar();