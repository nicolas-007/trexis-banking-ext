export interface UiAddressesMock {
    type: string,
    line1: string,
    city: string,
    state: string,
    postalCode: string,
    country: string,
    primary: boolean
}
export interface UiContactPointsMock {
  name: string;
  type: string;
  primary: boolean;
  value: string;
  prefix?: string;
}
export interface UiEntitiesMock {
  name: string,
  type: string,
  allowedActions: any,
  primary: boolean,
  addresses: UiAddressesMock[],
  contactPoints: UiContactPointsMock[]
}
export interface UiUserProfileMock {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  emailVerified: boolean,
  enabled: boolean,
  idpStatus: string,
  userType: string,
  lastLogin: string,
  addresses: UiAddressesMock[],
  contactPoints: UiContactPointsMock[],
  entities: UiEntitiesMock[],
}

export const MOCK_SECTIONS: UiUserProfileMock =
{
  username: "tony.stark",
  firstName: "Anthony",
  lastName: "Stark",
  email: "tony.stark@trexis.net",
  emailVerified: true,
  enabled: true,
  idpStatus: "ACTIVE",
  userType: "ENTITY_ADMIN",
  lastLogin: "2025-10-08T07:16:26.127Z",
  addresses: [
    {
      type: "RESIDENTIAL",
      line1: "10880 Malibu Point #100b",
      city: "Malibu",
      state: "CA",
      postalCode: "90265",
      country: "US",
      primary: true
    }
  ],
  contactPoints: [
    {
      type: "EMAIL",
      name: "Email",
      value: "tony.stark@trexis.net",
      primary: false,
    },
    {
      type: "VOICE",
      name: "Home",
      prefix: "1",
      value: "9098832276",
      primary: false,
    },
    {
      type: "SMS",
      name: "Mobile",
      prefix: "1",
      value: "9098832276",
      primary: false,
    }
  ],
  entities: [
    {
      name: "Stark Industries",
      type: "BUSINESS",
      allowedActions: [],
      primary: false,
      addresses: [
        {
          type: "BUSINESS",
          line1: "151 Anderson Drive Apt. 8A",
          city: "Costa Mesa",
          state: "CA",
          postalCode: "92627",
          country: "US",
          primary: true
        }
      ],
      contactPoints: [
        {
          type: "EMAIL",
          name: "Email",
          value: "stark.industries@trexis.net",
          primary: false
        },
        {
          type: "VOICE",
          name: "Home",
          prefix: "1",
          value: "4445566767",
          primary: false
        },
        {
          type: "SMS",
          name: "Mobile",
          prefix: "1",
          value: "7568787645",
          primary: false
        }
      ]
    },
    {
      name: "Avengers",
      type: "BUSINESS",
      allowedActions: [],
      primary: false,
      addresses: [
        {
          type: "BUSINESS",
          line1: "151 Anderson Drive Apt. 8A",
          city: "Costa Mesa",
          state: "CA",
          postalCode: "92627",
          country: "US",
          primary: true
        }
      ],
      contactPoints: [
        {
          type: "EMAIL",
          name: "Email",
          value: "avengers@trexis.net",
          primary: false
        },
        {
          type: "VOICE",
          name: "Home",
          prefix: "1",
          value: "4445566767",
          primary: false
        },
        {
          type: "SMS",
          name: "Mobile",
          prefix: "1",
          value: "7568787645",
          primary: false
        }
      ]
    }
  ]
};