<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Song;
use Illuminate\Database\Eloquent\SoftDeletes;

class Albuns extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = ["artistas_id", "title", "release_year", "cover_image"];
    public function songs(){
        return $this->hasMany(Song::class, 'album_id');
    }
    
    public function artista() {
    // Este álbum PERTENCE A um Artista
    return $this->belongsTo(Artistas::class, 'artistas_id');
}
}

