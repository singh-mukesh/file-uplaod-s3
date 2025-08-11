const AWS = require('aws-sdk');
const s3 = new AWS.S3();

exports.handler = async () => {
  const params = {
    Bucket: process.env.BUCKET_NAME,
    Key: `${Date.now()}.jpg`,
    Expires: 60,
    ContentType: 'image/jpeg'
  };

  const url = await s3.getSignedUrlPromise('putObject', params);
  return { statusCode: 200, body: JSON.stringify({ uploadUrl: url }) };
};
