package com.example.petReach.config;

import com.amazonaws.auth.AWSStaticCredentialsProvider;
import com.amazonaws.auth.BasicAWSCredentials;
import com.amazonaws.client.builder.AwsClientBuilder;
import com.amazonaws.regions.Regions;
import com.amazonaws.services.s3.AmazonS3;
import com.amazonaws.services.s3.AmazonS3ClientBuilder;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;


@Configuration
public class S3Config {

    @Value("${aws.access-key}")
    private String accessKey;

    @Value("${aws.secret-key}")
    private String secretKey;

    @Value("${aws.region}")
    private String region;

    @Value("${aws.s3.endpoint:}") // Optional, if using a custom endpoint (like MinIO)
    private String endpoint;

//@Bean
//    public S3Client s3Client() {
//        S3Client.Builder builder = S3Client.builder()
//                .region(Region.of(region))
//                .credentialsProvider(
//                        StaticCredentialsProvider.create(
//                                AwsBasicCredentials.create(accessKey, secretKey)
//                        )
//                );
//
//        if (!endpoint.isBlank()) {
//            builder.endpointOverride(URI.create(endpoint));
//        }
//
//        return builder.build();
//    }
//    @Bean
//    public S3Presigner s3Presigner() {
//        S3Presigner.Builder builder = S3Presigner.builder()
//                .region(Region.of(region))
//                .credentialsProvider(
//                        StaticCredentialsProvider.create(
//                                AwsBasicCredentials.create(accessKey, secretKey)
//                        )
//                );
//
//        if (!endpoint.isBlank()) {
//            builder.endpointOverride(URI.create(endpoint));
//        }
//
//        return builder.build();
//    }

    @Bean
    public AmazonS3 amazonS3() {
        BasicAWSCredentials credentials = new BasicAWSCredentials(accessKey, secretKey);

        AmazonS3ClientBuilder builder = AmazonS3ClientBuilder.standard()
                .withCredentials(new AWSStaticCredentialsProvider(credentials));

        if (!endpoint.isBlank()) {
            com.amazonaws.ClientConfiguration clientConfig = new com.amazonaws.ClientConfiguration();
            clientConfig.setSignerOverride("AWSS3V4SignerType");
            builder.withClientConfiguration(clientConfig);
            builder.withEndpointConfiguration(new AwsClientBuilder.EndpointConfiguration(endpoint, region));
            builder.withPathStyleAccessEnabled(true);
            builder.disableChunkedEncoding();
        } else {
            builder.withRegion(Regions.fromName(region));
        }

        return builder.build();
    }
}





