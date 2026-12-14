function username(){
    let nome=prompt('USERNAME: ');
    nome || alert('Canceled');
    nome != 'Admin' && alert('Non ti conosco');
    let password= nome == 'Admin'  && prompt('Password');
    password || alert('Canceled')
    password !='Agnell1no' && alert('Wrong password');
    password == 'Agnell1no' && alert('Welcome');
}

username()