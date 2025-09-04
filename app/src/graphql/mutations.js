import { gql } from '@apollo/client/core'

export const TOKEN_AUTH = gql`
  mutation TokenAuth($username: String!, $password: String!) {
    tokenAuth(username: $username, password: $password) {
      token
      payload
      refreshExpiresIn
    }
  }
`

export const CREATE_USER = gql`
  mutation CreateUser($username: String!, $email: String!, $password: String!, $firstName: String, $lastName: String) {
    createUser(username: $username, email: $email, password: $password, firstName: $firstName, lastName: $lastName) {
      user {
        id
        username
        email
        firstName
        lastName
      }
      success
    }
  }
`