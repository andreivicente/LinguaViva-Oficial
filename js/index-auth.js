import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
let usuarioAtual = null;

onAuthStateChanged(auth, async (user) => {
  usuarioAtual = user;
  
  // Atualiza a interface do header dependendo do estado de login
  if ($('link-entrar')) $('link-entrar').style.display = user ? 'none' : '';
  if ($('btn-inscreva')) $('btn-inscreva').style.display = user ? 'none' : '';
  if ($('link-painel')) {
    $('link-painel').classList.toggle('hidden', !user);
    $('link-painel').classList.toggle('inline-flex', !!user);
  }
  if ($('btn-logout-header')) {
    $('btn-logout-header').classList.toggle('hidden', !user);
    $('btn-logout-header').classList.toggle('inline-flex', !!user);
  }
  
  if (!user) return;

  let nome = user.displayName || (user.email || 'Usuário').split('@')[0];
  try {
    const snap = await getDoc(doc(db, 'usuarios', user.uid));
    if (snap.exists() && snap.data().nome) nome = snap.data().nome;
  } catch (e) { console.error(e); }
  
  if ($('header-user-name')) $('header-user-name').textContent = nome.split(' ')[0];
  if ($('form-nome') && !$('form-nome').value) $('form-nome').value = nome;
  if ($('form-email') && !$('form-email').value && user.email) $('form-email').value = user.email;
});

if ($('btn-logout-header')) {
  $('btn-logout-header').addEventListener('click', () => signOut(auth));
}

window.salvarInscricaoNoBanco = async function (dados) {
  try {
    if (usuarioAtual) dados.uid = usuarioAtual.uid;
    
    // Salva na coleção principal de inscrições
    await addDoc(collection(db, "inscricoes"), dados);
    console.log("Dados salvos com sucesso no Firestore!");
    
    // Se for aluno, cria a matrícula
    if (usuarioAtual && dados.tipoUsuario === 'aluno') {
      await addDoc(collection(db, "usuarios", usuarioAtual.uid, "matriculas"), {
        idioma: dados.idioma, 
        nivel: dados.nivel || null, 
        modalidade: dados.modalidade || null,
        progresso: 0, 
        nota: null, 
        criadoEm: serverTimestamp()
      });
    }
    return true;
  } catch (error) {
    console.error("Erro ao salvar no banco: ", error);
    return false;
  }
};