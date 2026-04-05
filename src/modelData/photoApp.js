// Fake model data for photo app
// This simulates models.userModel, models.userListModel, models.photoOfUserModel

const users = [
  {
    _id: '_id1',
    first_name: 'John',
    last_name: 'Doe',
    location: 'San Francisco',
    description: 'Software Engineer',
    occupation: 'Engineer'
  },
  {
    _id: '_id2',
    first_name: 'Jane',
    last_name: 'Smith',
    location: 'New York',
    description: 'Artist',
    occupation: 'Painter'
  }
  // Add more users as needed
];

const photos = {
  '_id1': [
    {
      _id: 'photo1',
      user_id: '_id1',
      date_time: new Date('2024-01-01'),
      file_name: 'image1.jpg',
      comments: [
        {
          _id: 'comm1',
          photo_id: 'photo1',
          user: users[1],
          date_time: new Date('2024-01-02'),
          comment: 'Nice photo!'
        }
      ]
    }
  ],
  '_id2': [
    {
      _id: 'photo2',
      user_id: '_id2',
      date_time: new Date('2024-01-03'),
      file_name: 'image2.jpg',
      comments: []
    }
  ]
};

const schemaInfo = {
  _id: 'schema1',
  __v: 1,
  load_date_time: new Date().toISOString()
};

export default {
  userModel: (userId) => users.find(u => u._id === userId),
  userListModel: () => users,
  photoOfUserModel: (userId) => photos[userId] || [],
  schemaInfoModel: () => schemaInfo
};
