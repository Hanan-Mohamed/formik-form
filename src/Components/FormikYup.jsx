import React from 'react'
import '../Styles/FormikYup.css'

import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const countries = [
    // { value: "", label: "select country" },
    { value: "Egypt", label: "Egypt" },
    { value: "KSA", label: "KSA" },
    { value: "london", label: "london" },

]

const FormikYup = () => {

    const initialValue = {

        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        country: "",
        terms: false

    }

    const validationSchema = Yup.object({

        firstName: Yup.string()
            .max(15, "first name must be less than 15 char")
            .required("first name is required"),

        lastName: Yup.string()
            .max(15, "last name must be less than 15 char")
            .required("last name is required"),

        email: Yup.string()
            .email("Invalid email address")
            .required("email is required"),

        password: Yup.string()
            .min(6, "password must be at least 6 chars")
            .required("password is required"),

        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "password must match")
            .required("confirm password is required"),

        gender: Yup.string()
            .oneOf(["male", "female"], "select a gender")
            .required("Gender is required"),

        country: Yup.string().required("country is required"),

        terms: Yup.boolean()
            .oneOf([true], "you must accept")
            .required("terms is required"),





    })

    const handleSubmit = async (values, { setSubmitting }) => {
        console.log(values);

        // simulate request (زي API)
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setSubmitting(false);
    };

    return (
        <div className="container">
            <div className="form-card">
                <h2>Sign Up Form</h2>
                <Formik
                    initialValues={initialValue}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >

                    {({ isSubmitting }) => (

                        <Form>
                            <div className="form-group">
                                <label>First Name</label>
                                <Field name="firstName" placeholder="Enter first name" />
                                <ErrorMessage name='firstName' component="div" className="error" />
                            </div>

                            <div className="form-group">
                                <label>Last Name</label>
                                <Field name="lastName" placeholder="Enter last name" />
                                <ErrorMessage name='lastName' component="div" className="error" />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <Field type="email" name="email" placeholder="Enter email" />
                                <ErrorMessage name='email' component="div" className="error" />
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <Field type="password" name="password" placeholder="Enter password" />
                                <ErrorMessage name='password' component="div" className="error" />
                            </div>


                            <div className="form-group">
                                <label>Confirm Password</label>
                                <Field type="password" name="confirmPassword" placeholder="Confirm password" />
                                <ErrorMessage name='confirmPassword' component="div" className="error" />
                            </div>

                            <div className="form-group">
                                <label>Gender</label>
                                <div className="radio-group">

                                    <label>
                                        <Field type="radio" name="gender" value="male" /> Male
                                    </label>
                                    <label>
                                        <Field type="radio" name="gender" value="female" /> Female
                                    </label>
                                </div>
                                <ErrorMessage name='gender' component="div" className="error" />
                            </div>

                            <div className="form-group">
                                <label>Country</label>
                                <Field as="select" name="country">
                                    <option value="" disabled>Select country</option>
                                    {countries.map((c) => (
                                        <option key={c.value} value={c.value}>{c.label}</option>
                                    ))}
                                </Field>
                                <ErrorMessage name='country' component="div" className="error" />
                            </div>



                            <div className="checkbox-group">
                                <Field type="checkbox" name="terms" />
                                <label>I accept terms</label>
                            </div>

                            <ErrorMessage name='terms' component="div" className="error" />
                            <button type='submit' disabled={isSubmitting}>
                                {isSubmitting ? "Submitting..." : "Sign Up"}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    )
}

export default FormikYup