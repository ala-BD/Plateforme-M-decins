require('dotenv').config();
const { sendSMS } = require('../utils/reminderService');

async function test() {
  const recipient = '+21698115865'; // Numéro cible pour le test
  
  console.log('=== TEST DE CONFIGURATION TWILIO ===');
  console.log(`🚀 Envoi vers : ${recipient}`);
  console.log(`📤 Config Twilio :`);
  console.log(`   - Account SID: ${process.env.TWILIO_ACCOUNT_SID ? '✅ Configuré' : '❌ Manquant'}`);
  console.log(`   - Auth Token: ${process.env.TWILIO_AUTH_TOKEN ? '✅ Configuré' : '❌ Manquant'}`);
  console.log(`   - WhatsApp Number: ${process.env.TWILIO_WHATSAPP_NUMBER || '❌ Manquant'}`);

  const message = "✨ *Test MediConnect* ✨\n\nCeci est un test de votre plateforme. Si vous recevez ce message, la configuration Twilio est opérationnelle ! ✅";
  
  const result = await sendSMS(recipient, message);
  
  console.log('\n=== RÉSULTAT DU TEST ===');
  if (result.success) {
    if (result.simulated) {
      console.log('⚠️ SIMULATION : Configuration Twilio incomplète');
      console.log('   ➤ Créez un fichier .env avec vos identifiants Twilio');
      console.log('   ➤ Copiez .env.example vers .env et configurez-le');
    } else {
      console.log('✅ SUCCÈS RÉEL ! Message transmis à Twilio');
      console.log(`   ➤ SID du message : ${result.messageId}`);
      console.log('   ➤ Vérifiez votre WhatsApp pour confirmation');
    }
  } else {
    console.log('❌ ÉCHEC DU TEST');
    console.log(`   ➤ Erreur : ${result.error}`);
    if (result.details) {
      console.log('   ➤ Détails :', result.details);
    }
    console.log('\n💡 Solutions possibles :');
    console.log('   1. Vérifiez vos identifiants Twilio dans .env');
    console.log('   2. Assurez-vous que le compte Twilio est actif');
    console.log('   3. Vérifiez que le numéro WhatsApp est validé');
  }
}

test();
