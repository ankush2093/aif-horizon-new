import React from 'react'
import styles from '@/app/styles/registerForm.module.scss'

const RegisterForm = () => {
  return (
    <div>
         <h2 className='text-2xl font-bold text-center mt-15'>Internship for Students –  <span className='bg-blue-700 rounded-sm'> Application Form </span> </h2>
  
    <section className={styles.ApplicationForm}>
       
    <form>
      <label>
        Name
        <input type="text" name="name" />
      </label>
      <label>
        Email Address *
        <input type="email" name="email" />
      </label>
      <label>
        WhatsApp number *
        <input type="text" name="whatsapp" />
      </label>
      <label>
        College Name
        <input type="text" name="college" />
      </label>
      <label>
        Password *
        <input type="password" name="password" />
      </label>
      <label>
        Confirm Password *
        <input type="password" name="confirmPassword" />
      </label>
      <button type="submit" className={styles.register}>
        Register
      </button>
      <button type="button" className={styles.login}>
        Login
      </button>
    </form>

    <div className={styles.imageContainer}>
      <img src="https://stackskool.com/wp-content/uploads/2024/05/Login-image.png" alt="Graduate Image" />
    </div>
  </section>
  </div>
  )
}

export default RegisterForm;