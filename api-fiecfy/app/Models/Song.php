<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Song extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = ["song_id", "playlist_id"];
    public function album(){
        $this->belongsTo(Albuns::class, 'album_id');
    }

    public function playlists(){
        return $this->belongsToMany(Playlist::class);
    }
}
