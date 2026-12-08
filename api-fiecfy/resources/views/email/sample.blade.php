**Arquivo: `resources/views/email/sample.blade.php`**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bem-vindo ao Playfy!</title>
</head>

<body style="margin: 0; padding: 0; background-color: #121212; font-family: Arial, Helvetica, sans-serif; color: #ffffff;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0"
        style="background-color: #121212; padding: 40px 15px;">

        <tr>
            <td align="center">

                <table width="600" cellpadding="0" cellspacing="0" border="0"
                    style="max-width: 600px; width: 100%; background-color: #181818; border-radius: 12px; overflow: hidden;">

                    <!-- HEADER -->
                    <tr>
                        <td align="center" style="padding: 35px 20px 25px;">

                            <h1 style="margin: 0; color: #1ed760; font-size: 36px; font-weight: bold; letter-spacing: -1px;">
                                ♪ Playfy
                            </h1>

                            <p style="margin: 8px 0 0; color: #b3b3b3; font-size: 13px;">
                                DESCUBRA O MELHOR DA MÚSICA.
                            </p>

                        </td>
                    </tr>

                    <!-- BANNER -->
                    <tr>
                        <td align="center"
                            style="background-color: #1ed760; padding: 40px 25px;">

                            <h2 style="margin: 0; color: #121212; font-size: 30px; font-weight: bold;">
                                Seja bem-vindo!
                            </h2>

                            <p style="margin: 12px 0 0; color: #121212; font-size: 16px;">
                                A sua jornada musical começa agora
                            </p>

                        </td>
                    </tr>

                    <!-- CONTENT -->
                    <tr>
                        <td style="padding: 35px 35px 20px;">

                            <h2 style="margin: 0 0 18px; color: #ffffff; font-size: 23px;">
                                Olá, futuro amante da música! 🎧
                            </h2>

                            <p style="color: #b3b3b3; font-size: 15px; line-height: 1.8; margin: 0 0 18px;">
                                Estamos muito felizes em ter você com a gente!
                                Sua conta no <strong style="color: #1ed760;">Playfy</strong>
                                foi criada com sucesso.
                            </p>

                            <p style="color: #b3b3b3; font-size: 15px; line-height: 1.8; margin: 0 0 25px;">
                                Prepare-se para explorar músicas, descobrir novos artistas,
                                criar playlists e aproveitar seus sons favoritos em um só lugar.
                            </p>

                            <!-- FEATURES -->
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">

                                <tr>
                                    <td style="padding: 12px; background-color: #242424; border-radius: 8px;">
                                        <p style="margin: 0; color: #ffffff; font-size: 15px;">
                                            🎵 <strong>Explore músicas</strong>
                                        </p>
                                        <p style="margin: 6px 0 0 27px; color: #b3b3b3; font-size: 13px;">
                                            Descubra novos sons e artistas.
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td height="12"></td>
                                </tr>

                                <tr>
                                    <td style="padding: 12px; background-color: #242424; border-radius: 8px;">
                                        <p style="margin: 0; color: #ffffff; font-size: 15px;">
                                            ❤️ <strong>Crie suas playlists</strong>
                                        </p>
                                        <p style="margin: 6px 0 0 27px; color: #b3b3b3; font-size: 13px;">
                                            Organize suas músicas favoritas.
                                        </p>
                                    </td>
                                </tr>

                                <tr>
                                    <td height="12"></td>
                                </tr>

                                <tr>
                                    <td style="padding: 12px; background-color: #242424; border-radius: 8px;">
                                        <p style="margin: 0; color: #ffffff; font-size: 15px;">
                                            🎧 <strong>Aproveite sua experiência</strong>
                                        </p>
                                        <p style="margin: 6px 0 0 27px; color: #b3b3b3; font-size: 13px;">
                                            Sua música sempre com você.
                                        </p>
                                    </td>
                                </tr>

                            </table>

                            <!-- BUTTON -->
                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center" style="padding: 35px 0;">

                                        <a href="{{ config('app.url') }}"
                                            style="display: inline-block; background-color: #1ed760; color: #121212; text-decoration: none; padding: 16px 38px; border-radius: 30px; font-size: 15px; font-weight: bold;">
                                            ACESSAR O PLAYFY
                                        </a>

                                    </td>
                                </tr>
                            </table>

                            <p style="color: #b3b3b3; font-size: 14px; line-height: 1.7; text-align: center;">
                                Obrigado por escolher o Playfy.<br>
                                Esperamos que você encontre sua próxima música favorita por aqui!
                            </p>

                        </td>
                    </tr>

                    <!-- FOOTER -->
                    <tr>
                        <td align="center"
                            style="background-color: #101010; padding: 25px 20px;">

                            <p style="margin: 0; color: #1ed760; font-size: 20px; font-weight: bold;">
                                ♪ Playfy
                            </p>

                            <p style="margin: 10px 0; color: #777777; font-size: 12px;">
                                Sua música. Seu momento.
                            </p>

                            <p style="margin: 0; color: #666666; font-size: 11px; line-height: 1.6;">
                                Este é um e-mail automático enviado pelo Playfy.<br>
                                © 2026 Playfy. Todos os direitos reservados.
                            </p>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>

    </table>

</body>
</html>
```
