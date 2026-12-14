// Choosing a new password. Without a link from the email: it asks for the email and the accounts service sends the link. With it: the new password.
// The password goes straight to the accounts service; nothing is kept here, and the key of the link leaves the address bar at once.
{
  const URL_ = 'https://hjueikpcdbogxfgekpho.supabase.co', KEY = 'sb_publishable_mJm9ZHMXtjK4i2KIiPdj6g_d8pNQekb'
  const $ = (s) => document.querySelector(s)
  const T = {
    en: { askTitle: 'Forgot your password?', askText: 'Write the email of your account and we send you a link to choose a new one.', email: 'Email', send: 'Send me the link', sent: 'If that email has a Kira account, the link is on its way. Look in spam too. It works for one hour.', setTitle: 'Choose a new password', setText: 'At least 8 characters. Then sign in with it in Kira.', p1: 'New password', p2: 'Write it again', show: 'Show the password', save: 'Save my password', doneTitle: 'Your password is changed', doneText: 'Open Kira Music and sign in with the new one. Kira is signed out on your devices, so nobody goes on with the old one.', old: 'That link is too old or was already used. Ask for another one here.', mail: 'Write a valid email.', short: 'The password needs 8 characters or more.', differ: 'The two passwords are not the same.', weak: 'That password is too easy to guess. Choose another one.', same: 'That is the password you already had. Choose another one.', wait: 'Too many tries. Wait a few minutes.', fail: 'The email could not be sent. Try again later, or ask for help in our Discord.', net: 'Could not reach the service. Check your internet.' },
    es: { askTitle: '¿Olvidaste tu contraseña?', askText: 'Escribe el correo de tu cuenta y te mandamos un enlace para elegir una nueva.', email: 'Correo', send: 'Mandarme el enlace', sent: 'Si ese correo tiene una cuenta de Kira, el enlace va en camino. Mira también en spam. Sirve durante una hora.', setTitle: 'Elige una contraseña nueva', setText: 'Al menos 8 caracteres. Luego entra con ella en Kira.', p1: 'Contraseña nueva', p2: 'Escríbela otra vez', show: 'Ver la contraseña', save: 'Guardar mi contraseña', doneTitle: 'Tu contraseña ya está cambiada', doneText: 'Abre Kira Music y entra con la nueva. La sesión se cerró en tus dispositivos, para que nadie siga con la vieja.', old: 'Ese enlace ya caducó o ya se usó. Pide otro aquí.', mail: 'Escribe un correo válido.', short: 'La contraseña necesita 8 caracteres o más.', differ: 'Las dos contraseñas no son iguales.', weak: 'Esa contraseña es muy fácil de adivinar. Elige otra.', same: 'Esa es la contraseña que ya tenías. Elige otra.', wait: 'Demasiados intentos. Espera unos minutos.', fail: 'No se pudo mandar el correo. Prueba más tarde o pide ayuda en nuestro Discord.', net: 'No se pudo conectar. Revisa tu internet.' },
    pt: { askTitle: 'Esqueceu sua senha?', askText: 'Escreva o e-mail da sua conta e enviamos um link para escolher uma nova.', email: 'E-mail', send: 'Enviar o link', sent: 'Se esse e-mail tiver uma conta do Kira, o link está a caminho. Olhe também no spam. Vale por uma hora.', setTitle: 'Escolha uma senha nova', setText: 'Pelo menos 8 caracteres. Depois entre com ela no Kira.', p1: 'Senha nova', p2: 'Escreva de novo', show: 'Mostrar a senha', save: 'Salvar minha senha', doneTitle: 'Sua senha foi trocada', doneText: 'Abra o Kira Music e entre com a nova. A sessão foi encerrada nos seus dispositivos, para ninguém continuar com a antiga.', old: 'Esse link expirou ou já foi usado. Peça outro aqui.', mail: 'Escreva um e-mail válido.', short: 'A senha precisa de 8 caracteres ou mais.', differ: 'As duas senhas não são iguais.', weak: 'Essa senha é fácil demais de adivinhar. Escolha outra.', same: 'Essa é a senha que você já tinha. Escolha outra.', wait: 'Tentativas demais. Espere alguns minutos.', fail: 'Não foi possível enviar o e-mail. Tente mais tarde ou peça ajuda no nosso Discord.', net: 'Não foi possível conectar. Verifique sua internet.' },
    fr: { askTitle: 'Mot de passe oublié ?', askText: 'Écris l’e-mail de ton compte et nous t’envoyons un lien pour en choisir un nouveau.', email: 'E-mail', send: 'M’envoyer le lien', sent: 'Si cet e-mail a un compte Kira, le lien est en route. Regarde aussi dans les spams. Il est valable une heure.', setTitle: 'Choisis un nouveau mot de passe', setText: 'Au moins 8 caractères. Connecte-toi ensuite avec lui dans Kira.', p1: 'Nouveau mot de passe', p2: 'Écris-le encore', show: 'Afficher le mot de passe', save: 'Enregistrer mon mot de passe', doneTitle: 'Ton mot de passe est changé', doneText: 'Ouvre Kira Music et connecte-toi avec le nouveau. La session est fermée sur tes appareils, pour que personne ne continue avec l’ancien.', old: 'Ce lien a expiré ou a déjà servi. Demande-en un autre ici.', mail: 'Écris un e-mail valide.', short: 'Le mot de passe doit avoir 8 caractères ou plus.', differ: 'Les deux mots de passe ne sont pas identiques.', weak: 'Ce mot de passe est trop facile à deviner. Choisis-en un autre.', same: 'C’est le mot de passe que tu avais déjà. Choisis-en un autre.', wait: 'Trop d’essais. Attends quelques minutes.', fail: 'L’e-mail n’a pas pu être envoyé. Réessaie plus tard ou demande de l’aide sur notre Discord.', net: 'Connexion impossible. Vérifie ton internet.' },
    tr: { askTitle: 'Şifreni mi unuttun?', askText: 'Hesabının e-postasını yaz, yeni bir şifre seçmen için bağlantı gönderelim.', email: 'E-posta', send: 'Bağlantıyı gönder', sent: 'Bu e-postanın bir Kira hesabı varsa bağlantı yolda. Spam klasörüne de bak. Bir saat geçerlidir.', setTitle: 'Yeni bir şifre seç', setText: 'En az 8 karakter. Sonra Kira’ya onunla giriş yap.', p1: 'Yeni şifre', p2: 'Tekrar yaz', show: 'Şifreyi göster', save: 'Şifremi kaydet', doneTitle: 'Şifren değişti', doneText: 'Kira Music’i aç ve yenisiyle giriş yap. Kimse eskisiyle devam etmesin diye cihazlarındaki oturum kapatıldı.', old: 'Bu bağlantının süresi dolmuş ya da zaten kullanılmış. Buradan yenisini iste.', mail: 'Geçerli bir e-posta yaz.', short: 'Şifre en az 8 karakter olmalı.', differ: 'İki şifre aynı değil.', weak: 'Bu şifre çok kolay tahmin edilir. Başka bir tane seç.', same: 'Bu zaten kullandığın şifre. Başka bir tane seç.', wait: 'Çok fazla deneme. Birkaç dakika bekle.', fail: 'E-posta gönderilemedi. Daha sonra dene ya da Discord’umuzda yardım iste.', net: 'Bağlanılamadı. İnternetini kontrol et.' },
    pl: { askTitle: 'Nie pamiętasz hasła?', askText: 'Wpisz e-mail swojego konta, a wyślemy link do wybrania nowego.', email: 'E-mail', send: 'Wyślij mi link', sent: 'Jeśli ten e-mail ma konto Kira, link jest w drodze. Zajrzyj też do spamu. Działa przez godzinę.', setTitle: 'Wybierz nowe hasło', setText: 'Co najmniej 8 znaków. Potem zaloguj się nim w Kirze.', p1: 'Nowe hasło', p2: 'Wpisz je jeszcze raz', show: 'Pokaż hasło', save: 'Zapisz moje hasło', doneTitle: 'Twoje hasło jest zmienione', doneText: 'Otwórz Kira Music i zaloguj się nowym. Wylogowaliśmy twoje urządzenia, żeby nikt nie korzystał ze starego.', old: 'Ten link wygasł albo został już użyty. Poproś tu o nowy.', mail: 'Wpisz prawidłowy e-mail.', short: 'Hasło musi mieć co najmniej 8 znaków.', differ: 'Hasła nie są takie same.', weak: 'To hasło jest zbyt łatwe do odgadnięcia. Wybierz inne.', same: 'To hasło już masz. Wybierz inne.', wait: 'Za dużo prób. Poczekaj kilka minut.', fail: 'Nie udało się wysłać e-maila. Spróbuj później albo poproś o pomoc na naszym Discordzie.', net: 'Brak połączenia. Sprawdź internet.' }
  }
  const asked = new URLSearchParams(location.search)
  const lang = [asked.get('l'), ...(navigator.languages ?? [])].map((x) => String(x ?? '').slice(0, 2)).find((x) => T[x]) ?? 'en'
  const t = T[lang]
  document.documentElement.lang = lang
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t[e.dataset.t]

  // what the link of the email brings: a pass (`access_token`), a single-use key (`k`) or an error
  const hash = new URLSearchParams(location.hash.slice(1))
  let pass = hash.get('access_token') ?? ''
  const key = hash.get('k') ?? ''
  const bad = !!hash.get('error')
  history.replaceState(null, '', location.pathname)

  const say = (text, wrong = true) => {
    $('#say').textContent = text
    $('#say').className = wrong ? 'bad' : ''
    $('#say').hidden = !text
  }
  const head = (title, text) => {
    $('#title').textContent = title
    $('#text').textContent = text
  }
  const ask = async (method, path, body, token) => {
    const r = await fetch(URL_ + path, { method, headers: { apikey: KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined })
    return { ok: r.ok, status: r.status, j: await r.json().catch(() => ({})) }
  }
  const wrong = (r) => {
    const c = `${r.j.error_code ?? ''} ${r.j.msg ?? r.j.message ?? ''}`
    if (r.status === 429) return t.wait
    if (/same_password|should be different/i.test(c)) return t.same
    if (/weak_password|password should|easy to guess/i.test(c)) return t.weak
    if (/validation_failed|invalid.*email|email.*invalid/i.test(c)) return t.mail
    return ''
  }
  const toAsk = () => {
    head(t.askTitle, t.askText)
    $('#ask').hidden = false
    $('#set').hidden = true
  }
  const during = async (form, work) => {
    const b = form.querySelector('button')
    b.disabled = true
    say('')
    try {
      await work()
    } catch {
      say(t.net)
    }
    b.disabled = false
  }

  if (pass || key) {
    head(t.setTitle, t.setText)
    $('#ask').hidden = true
    $('#set').hidden = false
    $('#p1').focus()
  } else {
    toAsk()
    if (bad) say(t.old)
    $('#email').focus()
  }

  $('#show').onchange = (e) => {
    for (const i of [$('#p1'), $('#p2')]) i.type = e.target.checked ? 'text' : 'password'
  }
  $('#ask').onsubmit = (e) => {
    e.preventDefault()
    const email = $('#email').value.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say(t.mail)
    void during($('#ask'), async () => {
      const r = await ask('POST', '/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email })
      if (!r.ok) return say(wrong(r) || t.fail)
      $('#ask').hidden = true
      say(t.sent, false)
    })
  }
  $('#set').onsubmit = (e) => {
    e.preventDefault()
    const p = $('#p1').value
    if (p.length < 8) return say(t.short)
    if (p !== $('#p2').value) return say(t.differ)
    void during($('#set'), async () => {
      // the key is used only now, when the person presses: programs that open the links of an email to check them do not spend it
      if (!pass) {
        const v = await ask('POST', '/auth/v1/verify', { type: 'recovery', token_hash: key })
        if (!v.ok || !v.j.access_token) {
          toAsk()
          return say(v.status === 429 ? t.wait : t.old)
        }
        pass = v.j.access_token
      }
      const r = await ask('PUT', '/auth/v1/user', { password: p }, pass)
      if (r.status === 401 || r.status === 403) {
        pass = ''
        toAsk()
        return say(t.old)
      }
      if (!r.ok) return say(wrong(r) || t.net)
      await ask('POST', '/auth/v1/logout?scope=global', null, pass).catch(() => undefined)
      pass = ''
      $('#set').hidden = true
      head(t.doneTitle, t.doneText)
    })
  }
}
