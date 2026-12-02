
import { useState } from 'react'
import { validateCheckout } from '../validation.js'

const MAHALLAHS = ['Ali', 'Aminah', 'Faruq', 'Asiah', 'Bilal', 'Hafsa', 'Uthman','Zubair', 'Maryam', 'Ruqayyah', 'Safiyyah']

// A plain function: values in, errors object out. Empty object = valid.
//to validate input from user, if not valid, return error message
//trim - removes whitespace from both ends of a string. It does not affect the original string.


//onPlaceOrder - props from CartPage, passed down to CheckoutForm, called when form is submitted and valid
function CheckoutForm({ defaultName = '', onPlaceOrder }) {
    const [values, setValues] = useState({ name: defaultName, mahallah: '', pickupTime: '' }) // form values, initially empty
    const [errors, setErrors] = useState({}) //validation errors, if any. Empty object = valid.
    // One handler for every input: the input's name matches a key in values.
    function handleChange(event) {
    const { name, value } = event.target //DOM input that fired the change event. name = "name" or "mahallah" or "pickupTime", value = whatever the user typed or selected
    setValues((prev) => ({ ...prev, [name]: value }))
 }

 function handleSubmit(event) {
    event.preventDefault() // stop the page reloading
    const found = validateCheckout(values)
    setErrors(found)
    if (Object.keys(found).length === 0) {
        onPlaceOrder(values) // call the prop function to place the order, passing the form values
    }
 }

 //JSX for the form
 return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
        <h3>Checkout</h3>
        <label htmlFor="name">Name</label>
            <input id="name" name="name" value={values.name} onChange={handleChange} />
            {errors.name && <p className="field-error">{errors.name}</p>}
        <label htmlFor="mahallah">Mahallah</label>

        <select id="mahallah" name="mahallah" value={values.mahallah}
            onChange={handleChange}>
            <option value="">Select…</option>
            {MAHALLAHS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        
        {errors.mahallah && <p className="field-error">{errors.mahallah}</p>}
        <label htmlFor="pickupTime">Pickup Time</label>
        <input type="time" id="pickupTime" name="pickupTime" value={values.pickupTime} onChange={handleChange} />
        {errors.pickupTime && <p className="field-error">{errors.pickupTime}</p>}
        <button type="submit" className="btn">Place order</button>
    </form>
 )
}

export default CheckoutForm