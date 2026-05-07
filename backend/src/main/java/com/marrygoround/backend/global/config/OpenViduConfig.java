package com.marrygoround.backend.global.config;

import io.openvidu.java.client.OpenVidu;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import java.security.cert.X509Certificate;

@Configuration
public class OpenViduConfig {

    @Value("${openvidu.url}")
    private String openViduUrl;

    @Value("${openvidu.secret}")
    private String openViduSecret;

    /**
     * 프로덕션 환경용 OpenVidu 빈
     * 정상적인 SSL 인증서 검증을 수행합니다.
     */
    @Bean
    @Profile("!local")
    public OpenVidu openVidu() {
        return new OpenVidu(openViduUrl, openViduSecret);
    }

    /**
     * 로컬 개발 환경용 OpenVidu 빈
     * OpenVidu dev 컨테이너는 자체 서명(self-signed) 인증서를 사용하므로
     * SSL 검증을 비활성화하여 연결 오류를 방지합니다.
     * 프로덕션에서는 절대 사용하지 않습니다.
     */
    @Bean
    @Profile("local")
    public OpenVidu openViduLocal() throws Exception {
        disableSslVerification();
        return new OpenVidu(openViduUrl, openViduSecret);
    }

    /**
     * 로컬 개발 전용: JVM 전체의 SSL 인증서 검증을 비활성화합니다.
     * self-signed 인증서를 사용하는 로컬 OpenVidu에 연결하기 위해 필요합니다.
     */
    private void disableSslVerification() throws Exception {
        TrustManager[] trustAllCerts = new TrustManager[]{
            new X509TrustManager() {
                public X509Certificate[] getAcceptedIssuers() { return new X509Certificate[0]; }
                public void checkClientTrusted(X509Certificate[] certs, String authType) {}
                public void checkServerTrusted(X509Certificate[] certs, String authType) {}
            }
        };

        SSLContext sslContext = SSLContext.getInstance("TLS");
        sslContext.init(null, trustAllCerts, new java.security.SecureRandom());
        SSLContext.setDefault(sslContext);
        HttpsURLConnection.setDefaultSSLSocketFactory(sslContext.getSocketFactory());
        HttpsURLConnection.setDefaultHostnameVerifier((hostname, session) -> true);
    }
}
