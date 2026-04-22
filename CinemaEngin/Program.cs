using System;

namespace CinemaEngine
{
    class Program
    {
        static void Main(string[] args)
        {
            // O Electron vai passar os dados assim: "Batman" "Inteira" "B5"
            if (args.Length < 3)
            {
                Console.WriteLine("ERRO|Dados insuficientes.");
                return;
            }

            string filme = args[0];
            string tipo = args[1];
            string assento = args[2];
            double precoBase = 40.00;

            // Lógica de Meia-Entrada
            if (tipo.ToLower().Contains("meia")) 
            {
                precoBase = precoBase / 2;
            }

            // Gerando o Hash de Segurança do Bilhete (Obrigatório para o funcionário conferir)
            string hashTicket = "CINE-" + Guid.NewGuid().ToString().Substring(0, 8).ToUpper();

            // Saída que o Electron vai ler e mandar para a tela do PC
            Console.WriteLine($"FILME|{filme}");
            Console.WriteLine($"ASSENTO|{assento}");
            Console.WriteLine($"TIPO|{tipo}");
            Console.WriteLine($"PRECO|R$ {precoBase:F2}");
            Console.WriteLine($"HASH|{hashTicket}");
            Console.WriteLine($"DATA|{DateTime.Now:dd/MM/yyyy HH:mm}");
        }
    }
}