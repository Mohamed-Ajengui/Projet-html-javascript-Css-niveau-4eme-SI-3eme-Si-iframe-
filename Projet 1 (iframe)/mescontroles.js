function lien2(params) {
  document.getElementById("a1").style.backgroundColor = "#fff";
  document.getElementById("a1").style.color = "green";
  document.getElementById("a2").style.backgroundColor = "green";
  document.getElementById("a2").style.color = "#fff";
}
function lien1(params) {
  document.getElementById("a1").style.backgroundColor = "green";
  document.getElementById("a1").style.color = "#fff";
  document.getElementById("a2").style.backgroundColor = "#fff";
  document.getElementById("a2").style.color = "green";
}
function calculer1() {
  kg = document.getElementById("kg").value;
  cm = document.getElementById("cm").value;
  pre = document.getElementById("pre").value;
  prer = document.getElementById("prer");
  err1 = document.getElementById("erreurkg");
  err2 = document.getElementById("erreurcm");
  res = document.getElementById("res");
  if (pre.length == 0 || !verif(pre)) {
    prer.innerHTML = "Veuillez verifier votre prenom";
    return false;
  }
  if (isNaN(Number(kg)) || Number(kg) < 30 || Number(kg) > 200) {
    erreurkg.innerHTML = "Veuillez verifier votre Poids";
    return false;
  }
  if (isNaN(Number(cm)) || Number(cm) < 50 || Number(cm) > 250) {
    erreurcm.innerHTML = "Veuillez verifier votre Taille";
    return false;
  }
  kg2 = Number(kg);
  cm2 = cm / 100;
  cm2 = cm2 ** 2;
  Res = kg2 / cm2;
  alert(Res);
  if (Res < 18.5) {
    res.innerHTML = "vous etes maigre";
  }
  if (Res >= 18.5 && Res < 25) {
    res.innerHTML = "Votre poids est normale";
    return false;
  }
  if (Res >= 25 && Res < 30) {
    res.innerHTML = "Vous etes en surpoids";
    return false;
  }
  if (Res >= 30 && Res < 40) {
    res.innerHTML = "Vous etes en obisiter moderer";
    return false;
  }
  if (Res > 40) {
    res.innerHTML = "Vous etes en obisiter severe";
    return false;
  }
}
function calculer2() {
  pd = document.getElementById("pound").value;
  ft = document.getElementById("ft").value;
  pp = document.getElementById("pp").value;
  pre = document.getElementById("pre").value;
  prer = document.getElementById("prer");
  err1 = document.getElementById("erreurpd");
  err2 = document.getElementById("erreurft");
  err3 = document.getElementById("erreurpp");
  if (pre.length == 0 || !verif(pre)) {
    prer.innerHTML = "Veuillez verifier votre prenom";
    return false;
  }
  if (isNaN(Number(pd)) || Number(pd) < 65 || Number(pd) > 445) {
    err1.innerHTML = "Veuillez verifier votre Poids";
    return false;
  }
  if (isNaN(Number(ft)) || Number(ft) < 3 || Number(ft) > 8) {
    err2.innerHTML = "Veuillez verifier votre Taille en pied";
    return false;
  }
  if (isNaN(Number(pp)) || Number(pp) < 1 || Number(pp) > 11) {
    err3.innerHTML = "Veuillez verifier votre Taille en pouces";
    return false;
  }
  hi = 12 * Number(ft) + Number(pp);
  hi = hi ** 2;
  wi = 703 * Number(pd);
  Res = wi / hi;
  alert(Res);
  if (Res < 18.5) {
    res.innerHTML = "vous etes maigre";
  }
  if (Res >= 18.5 && Res < 25) {
    res.innerHTML = "Votre poids est normale";
    return false;
  }
  if (Res >= 25 && Res < 30) {
    res.innerHTML = "Vous etes en surpoids";
    return false;
  }
  if (Res >= 30 && Res < 40) {
    res.innerHTML = "Vous etes en obisiter moderer";
    return false;
  }
  if (Res > 40) {
    res.innerHTML = "Vous etes en obisiter severe";
    return false;
  }
}
function verif(ch = "") {
  d = "azertyuiopqsdfghjklmwxcvbnAZERTYUIOPQSDFGHJKLMWXCVBN";
  test = true;
  for (let i = 0; i < ch.length; i++) {
    if (d.indexOf(ch[i]) == -1) {
      test = false;
    }
  }
  return test;
}
