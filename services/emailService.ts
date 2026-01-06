
// import emailjs from '@emailjs/browser';
// import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, ACADEMY_NAME } from '../constants';
// import { Registration } from '../types';

// export const sendRegistrationEmail = async (reg: Registration) => {
//   const templateParams = {
//     to_name: "Administration " + ACADEMY_NAME,
//     from_name: `${reg.firstName} ${reg.lastName}`,
//     student_name: `${reg.lastName} ${reg.firstName}`,
//     language: reg.language,
//     training_type: reg.trainingType,
//     level: reg.level,
//     price: reg.price,
//     payment_mode: reg.paymentMode,
//     email: reg.email,
//     phone: reg.phone,
//     address: reg.address
//   };

//   try {
//     const response = await emailjs.send(
//       EMAILJS_SERVICE_ID,
//       EMAILJS_TEMPLATE_ID,
//       templateParams,
//       EMAILJS_PUBLIC_KEY
//     );
//     return response;
//   } catch (error) {
//     console.error('EmailJS Error:', error);
//     throw error;
//   }
// };
