import { gql } from '@apollo/client/core'

export const GET_USERS = gql`
  query GetUsers {
    users {
      id
      username
      email
      firstName
      lastName
      bio
      createdAt
    }
  }
`

export const GET_ME = gql`
  query GetMe {
    me {
      id
      username
      email
      firstName
      lastName
      bio
      profileImage
      createdAt
    }
  }
`