import { useState } from 'react'
const useForm = (initialValues) => {
 const [value, setValue] = useState(initialValues)

 const handleChange = (event) => {
  const { name, value } = event.target
 }
}