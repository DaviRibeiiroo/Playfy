<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Song extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = ["artistas_id", "title", "release_year", "cover_image", "album_id", "duration_seconds"];
    public function album(){
        $this->belongsTo(Albuns::class);
    }

    public function playlists(){
        return $this->belongsToMany(Playlist::class);
    }
}
