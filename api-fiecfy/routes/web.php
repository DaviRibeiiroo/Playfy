<?php

use Illuminate\Support\Facades\Route;
use PHPUnit\Framework\Constraint\StringMatchesFormatDescription;
use App\Http\Controllers\ArtistasController;

// Criando uma Classe
class FaixaMusical {
    // Propriedades Tipadas
    public string $titulo;
    public string $artista;

    //metodo constructor (roda quando chamado o 'new')
    public function __construct(string $tituloDesejado, string $artistaDesejado){
        $this->titulo = $tituloDesejado;
        $this->artista = $artistaDesejado;
    }

    //Ação do objeto
    public function getDetalhes():string {
        //Usando ponto ( . ) para concatenar
        return $this->titulo . " - " . $this->artista;
    }
}

class Artista {
    public string $nome;
    public string $estilo;
    public int $ouvintesMensais;
    public int $vendas;

    public function __construct(string $nomeDesejado, string $estiloDesejado, int $ouvintes = 10000, string $vendasTotal){
        $this->nome = $nomeDesejado;
        $this->estilo = $estiloDesejado;
        $this->ouvintesMensais = $ouvintes;
        $this->vendas = $vendasTotal;
    }

    public function isFamoso(){
        return $this->ouvintesMensais > 1000000;
    }

    public function typeError(int $varia){
        return;
    }
}