
export const buildProfilePayload = (profileData) => ({
    profilePhoto: profileData.profilePic,
    firstName: profileData.firstName,
    lastName: profileData.lastName,
    email: profileData.email,
    phone: profileData.phone,
    city: profileData.city,
    state: profileData.state,
    zipCode: profileData.zipCode,
    bio: profileData.bio,
    serviceCatalog: profileData.services,
    photoGallery: profileData.photoGallery,
    testimonials: profileData.testimonials,
    socialMediaUrls:profileData.socialMediaUrls,
    availability: {
      Monday: "9:00 AM - 6:00 PM",
      Tuesday: "9:00 AM - 6:00 PM",
      Wednesday: "9:00 AM - 6:00 PM",
      Thursday: "9:00 AM - 6:00 PM",
      Friday: "9:00 AM - 6:00 PM",
      Saturday: "10:00 AM - 2:00 PM",
      Sunday: "Closed",
    },
    roles: ["USER"],
  });
  