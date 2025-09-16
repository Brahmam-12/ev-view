{
    "ipsecTunnel": {
        "index": 0,
        "tunnelName": "BaseTunnel",
        "localNetworkInfo": "192.168.30.0/24,192.168.40.0/24",
        "localExternalIp": "71.1.1.2",
        "remoteNetworkInfo": "50.50.50.20/24,50.50.50.10/24",
        "remoteExternalIp": "20.20.20.2",
        "encryptionAlgorithm": "3DES",
        "authenticationAlgorithm": "SHA1",
        "groupName": "",
        "priority": 1,
        "siteDownInterval": 1,
        "keyMethodType": 1,
        "keyInfo": {
            "secretKeyInfo": {
                "skIkeLifetime": 480,
                "skKeyLifetime": 480,
                "skPresharedSecret": "1234",
                "skRemoteId": "20.20.20.2",
                "skLocalId": ""
            },
            "rsaSigKeyInfo": {
                "rskIkeLifetime": 0,
                "rskKeyLifetime": 0,
                "rskLocalRsaId": "",
                "rskRemoteRsaId": "",
                "rskRemotePublicKeyLength": 0,
                "rskRemotePublicKey": ""
            },
            "rsaCertsInfo": {
                "rcIkeLifetime": 0,
                "rcKeyLifetime": 0,
                "rcLocalId": "",
                "rcRemoteId": "",
                "rcLeftcertpath": "",
                "rcLeftprivkeypath": "",
                "rcRightcertpath": "",
                "rcCacertpath": "",
                "rcLeftcertdata": "",
                "rcRightcertdata": "",
                "rcCacertdata": "",
                "rcLeftprivkeydata": "",
                "rcCountry": "",
                "rcState": "",
                "rcLocality": "",
                "rcOrganization": "",
                "rcOrganizationalUnit": "",
                "rcCommonName": "",
                "rcKeybits": 0,
                "rcSelfsign": 0,
                "rcDays": 0,
                "rcSelfcreatedkey": 0,
                "isRsaCertUpdated": false
            }
        },
        "customInfo": {
            "enabled": 1,
            "ikePort": 500,
            "udpEncapPort": 1025
        },
        "natTraversal": "FORCED",
        "roadWarrior": false,
        "pfs": true,
        "tcpMss": 580,
        "dpdDelay": 50,
        "dpdTimeout": 12,
        "xauth": false,
        "xauthInfo": [
            {
                "uname": "",
                "passwd": ""
            }
        ],
        "isTemplate": false,
        "isAutoConfigured": false,
        "isBranchToBranch": false,
        "keyName": [
            ""
        ],
        "radiusConfig": {
            "enabled": true,
            "radiusServerConfig": {
                "address": "",
                "secret": "",
                "authPort": 1812,
                "acctPort": 1813
            }
        },
        "diffieHellmanGroupNumber": 5,
        "ikeEncryptionAlgorithm": "AES256",
        "ikeAuthenticationAlgorithm": "MD5",
        "ikeDiffieHellmanGroupNumber": 5,
        "routeBasedIpsecEnabled": true,
        "routeBasedLocalSubnetIp": "64.64.64.2",
        "routeBasedRemoteSubnetIp": "61.61.61.2",
        "tunnelAction": 0,
        "keyExchange": 2,
        "isEap": false,
        "vtiEncapsulationEnabled": false,
        "vtiEncapsulationIp": "",
        "vtiIfaceName": "",
        "certificateName": ""
    },
    "ipsecPingInfo": {
        "isPingEnabled": true,
        "isTunnelEnabled": true,
        "name": "BaseTunnel",
        "leftIp": "10.2.5.173",
        "rightIp": "10.2.5.172",
        "interval": 30,
        "upCount": 3,
        "downCount": 2,
        "action": "NOTIFYRESTART",
        "isSfEnabled": false,
        "sfGroupName": "",
        "sfPriority": 1
    },
    "status": {
        "name": "BaseTunnel",
        "status": 0,
        "isRoadwarrior": false
    }
}




{
    "ipsecTunnel": {
        "index": 0,
        "tunnelName": "BaseTunnel",
        "localNetworkInfo": "192.168.31.10/24",
        "localExternalIp": "64.64.64.2",
        "remoteNetworkInfo": "",
        "remoteExternalIp": "64.64.64.2",
        "encryptionAlgorithm": "AES128",
        "authenticationAlgorithm": "SHA1",
        "groupName": "",
        "priority": 1,
        "siteDownInterval": 1,
        "keyMethodType": 2,
        "keyInfo": {
            "secretKeyInfo": {
                "skIkeLifetime": 480,
                "skKeyLifetime": 480,
                "skPresharedSecret": "",
                "skRemoteId": "",
                "skLocalId": ""
            },
            "rsaSigKeyInfo": {
                "rskIkeLifetime": 300,
                "rskKeyLifetime": 310,
                "rskLocalRsaId": "@71.1.1.2",
                "rskRemoteRsaId": "@40.40.40.2",
                "rskRemotePublicKeyLength": 0,
                "rskRemotePublicKey": "0sMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApL7BzwuByCFLWqMj2Z0pjcmfUCNaepUAYSynjYHSr4ZEIQSek7BbNsUvpLNXK8cDHbMf+LEdagYZ9r3m7jRERjPyWkaOKhXeyQqs/zOhlIUyJVE9/bQGZbxGVbColTq1hsW9llHBgTjG1qUthlblRO938MGo2wkcHyzhUx4b0xmsNSEL7qlyro4/ueqlDdmztUh/0FwMf5y7W7VYNRUauJjfXfEqwqMbGKJpIjzNPvCdx7UheTcEG6nI1i15ha6LDSdDDD4gFlANdHf2dzLa7SBIS9B0jKNDAygyOGI1N7PYi34sCxYBj8W8NIam61Fc+naty6pOM8zGWo630le0PwIDAQAB"
            },
            "rsaCertsInfo": {
                "rcIkeLifetime": 480,
                "rcKeyLifetime": 480,
                "rcLocalId": "",
                "rcRemoteId": "",
                "rcLeftcertpath": "",
                "rcLeftprivkeypath": "",
                "rcRightcertpath": "",
                "rcCacertpath": "",
                "rcLeftcertdata": "",
                "rcRightcertdata": "",
                "rcCacertdata": "",
                "rcLeftprivkeydata": "",
                "rcCountry": "",
                "rcState": "",
                "rcLocality": "",
                "rcOrganization": "",
                "rcOrganizationalUnit": "",
                "rcCommonName": "",
                "rcKeybits": 0,
                "rcSelfsign": 1,
                "rcDays": 0,
                "rcSelfcreatedkey": 1,
                "isRsaCertUpdated": false
            }
        },
        "customInfo": {
            "enabled": 0,
            "ikePort": 500,
            "udpEncapPort": 4500
        },
        "natTraversal": "AUTO",
        "roadWarrior": false,
        "pfs": false,
        "tcpMss": 1372,
        "dpdDelay": 30,
        "dpdTimeout": 120,
        "xauth": false,
        "xauthInfo": [
            {
                "uname": "",
                "passwd": ""
            }
        ],
        "isTemplate": false,
        "isAutoConfigured": false,
        "isBranchToBranch": false,
        "keyName": [
            ""
        ],
        "radiusConfig": {
            "enabled": true,
            "radiusServerConfig": {
                "address": "",
                "secret": "",
                "authPort": 1812,
                "acctPort": 1813
            }
        },
        "ikeEncryptionAlgorithm": "AES128",
        "ikeAuthenticationAlgorithm": "SHA1",
        "ikeDiffieHellmanGroupNumber": 2,
        "diffieHellmanGroupNumber": 2,
        "routeBasedIpsecEnabled": true,
        "routeBasedLocalSubnetIp": "64.64.64.2",
        "routeBasedRemoteSubnetIp": "64.64.64.2",
        "tunnelAction": 0,
        "keyExchange": 2,
        "isEap": false,
        "vtiEncapsulationEnabled": false,
        "vtiEncapsulationIp": "",
        "vtiIfaceName": "",
        "certificateName": ""
    },
    "ipsecPingInfo": {
        "isPingEnabled": false,
        "isTunnelEnabled": false,
        "name": "",
        "leftIp": "",
        "rightIp": "",
        "interval": 0,
        "upCount": 0,
        "downCount": 0,
        "action": "",
        "isSfEnabled": false,
        "sfGroupName": "",
        "sfPriority": 0
    },
    "status": {
        "name": "",
        "status": 1,
        "isRoadwarrior": false
    }
}


{
    "rsaCertsInfo": {
        "rcIkeLifetime": 480,
        "rcKeyLifetime": 480,
        "rcLocalId": "testa",
        "rcRemoteId": "testc",
        "rcLeftcertpath": "localhost.cert.pem",
        "rcLeftprivkeypath": "pub.pem",
        "rcRightcertpath": "ubuntu-key.pem",
        "rcCacertpath": "cacerts",
        "rcLeftcertdata": "",
        "rcRightcertdata": "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEAui8u/ONIAz+v2P6jjT4/fVsP5otDbktNPxivFGGX05CsNo34\nvY1GSJOQCLzuMYw8gLjRlyS5OgqO24m4G1Ia1shA3726zFQP92NboEaDIiki8Xzr\nBofbDjSrOq6XJaow5zTklqi0JFzYlHJfRoqqqQz/6tuCwn+OyPDBkiJ9h5eV5Qz1\nCxb3EDQkPGPXd5Nc5tY62Iu0TSSwkTCOuKvHj42lE7kHhP+Kf094GMwqFYeEfCDr\nfyMH+xJ9fHeYp1+A1h9eizzODoc1xb5e7AQdLZnaOhoPJshMtNtJmzrFTNBpcI/M\nTK8+UOBSZ2rP5yUFb2Lp3BmhrXAKjwVqsc9SuQIDAQABAoIBAFxArt6dW3xInUA/\nBBkjQ+BAM8O/M30+EJt4BqBprwokgEBT3nFFxBKIE3FQ9BFW9E+vxCJJDwKEYr7D\nIZdf+m58MTDr2NgPuw2QjMEAz08o5OiVRfspa9BBJqrgAYKnLq4RVkaUdxYhbys2\n9KCGawNyrofXlpX7EGveZ3uaXWrGR6i5XuKJ6EuFtud3hCTYgwdaLfi+5rJzW+O9\nHNt7CG0es3oJTSGYxA5JAS0BHoPbUys9KI+SgsAx5R/sxJ1fABTsBif6PrdErgKH\np8gdLZGxjT0OcSaSAL6qHJ06aa98Hk8xIKusThigXgv9LN/1/6TxaBrcPJPzapCl\nYTnuCdECgYEA6WE17hsEj7r4zqkV3J+PNpRNaBjr599jATRIRZ0wBFzHqvhhjlQJ\nLQT6CxgNJzTlAbUe9T1zQo4t0KYXLGpwmRIEXv8pp3YA2g+6gVN73rF9QiMBRXNN\n4vs2HWP/vx8fGpDYbf+e/iTqTHuvczqQV9heceXN5W2RXS50mMcEK30CgYEAzDrs\n7C6W5wiu5Q2dBcqFvTyd5KkOCZwORzSph0eVnvr/LLyNdUYjX+fTpv5g9xeFU3bW\nipYUIBBgKMppDw/p616QxNC2icQN44KR+Hr0J9IinBcZbsXki7KbPMKuXCoRWJ+Q\npVUq+jrniS+LM/R2mQ3OIqUh/y2+6ybP02GMUO0CgYEAmd2FeN5HO5vBvj6sMzDf\nctSD1EXaAp284GZf38WqirXAzm/Dodq10gCd+gJ5aYfuFBodtwI0o4SpoA5g6N+k\nLMc8KoWAKPAbz6jfBbTMzh2mv5vkkq1ahHOrUeVED/WsxA8LIjqN0HD2KEbDfez2\njXQRkHY6MTDzzcN7C97qWOECgYB5wvP4SDqd2dZ0J66jgkBEN7ynVIdTAWCd4W7l\nga9ZzqmOYYgxEDUM++l7WZQ0HSjXPzXgAGRVTY4XI76JRWKgeovzW8BI2MOzDei7\nbYrdpvINf9Qg8Ak3pK/bBPLxbf9TiCaz+9gYwj/C0b67pheDXvC0RSHEwuBd0JD9\npN4EbQKBgExcRmiai5EQk4VypYjUmoMOHvYNKEDGA6FwQtmv8o1360ZgubrGsj0g\nmVWQWrEFiSTcn07WBus9TTCBqaOHi+JY6uMYMh57Lzd7/HdrchVvm5s9h5ZDcWxP\nTIFxNWuC/O2eclVzUd5uVhYYHPKpjw5KVyl5E1DpwUNI7JpSeM9B\n-----END RSA PRIVATE KEY-----",
        "rcCacertdata": "",
        "rcLeftprivkeydata": "",
        "rcCountry": "",
        "rcState": "",
        "rcLocality": "",
        "rcOrganization": "",
        "rcOrganizationalUnit": "",
        "rcCommonName": "",
        "rcKeybits": 0,
        "rcSelfsign": 1,
        "rcDays": 0,
        "rcSelfcreatedkey": 1,
        "isRsaCertUpdated": true
    }
}
{
    "rcIkeLifetime": 480,
    "rcKeyLifetime": 480,
    "rcLocalId": "testa",
    "rcRemoteId": "testc",
    "rcLeftcertpath": "localhost.cert.pem",
    "rcLeftprivkeypath": "pub.pem",
    "rcRightcertpath": "alice.key",
    "rcCacertpath": "cacerts",
    "rcLeftcertdata": "",
    "rcRightcertdata": "-----BEGIN RSA PRIVATE KEY-----\nMIIJKQIBAAKCAgEA3W29+ID6194bH6ejLrIC4hb2Ugo8v6ZC+Mrck2dNYMNPjcOK\nABvxxEtBamnSaeU/IY7FC/giN622LEtV/3oDcrua0+yWuVafyxmZyTKUb4/GUgaf\nRQPf/eiX9urWurtIK7XgNGFNUjYPq4dSJQPPhwCHE/LKAykWnZBXRrX0Dq4XyApN\nku0IpjIjEXH+8ixE12wH8wt7DEvdO7T3N3CfUbaITl1qBX+Nm2Z6q4Ag/u5rl8NJ\nfXg71ZmXA3XOj7zFvpyapRIZcPmkvZYn7SMCp8dXyXHPdpSiIWL2uB3KiO4JrUYv\nt2GzLBUThp+lNSZaZ/Q3yOaAAUkOx+1h08285Pi+P8lO+H2Xic4SvMq1xtLg2bNo\nPC5KnbRfuFPuUD2/3dSiiragJ6uYDLOyWJDivKGt/72OVTEPAL9o6T2pGZrwbQui\nFGrGTMZOvWMSpQtNl+tCCXlT4mWqJDRwuMGrI4DnnGzt3IKqNwS4Qyo9KqjMIPwn\nXZAmWPm3FOKe4sFwc5fpawKO01JZewDsYTDxVj+cwXwFxbE2yBiFz2FAHwfopwaH\n35p3C6lkcgP2k/zgAlnBluzACUI+MKJ/G0gv/uAhj1OHJQ3L6kn1SpvQ41/ueBjl\nunExqQSYD7GtZ1Kg8uOcq2r+WISE3Qc9MpQFFkUVllmgWGwYDuN3Zsez95kCAwEA\nAQKCAgBymEHxouau4z6MUlisaOn/Ej0mVi/8S1JrqakgDB1Kj6nTRzhbOBsWKJBR\nPzTrIv5aIqYtvJwQzrDyGYcHMaEpNpg5Rz716jPGi5hAPRH+7pyHhO/Watv4bvB+\nlCjO+O+v12+SDC1U96+CaQUFLQSw7H/7vfH4UsJmhvX0HWSSWFzsZRCiklOgl1/4\nvlNgB7MU/c7bZLyor3ZuWQh8Q6fgRSQj0kp1T\n-----END RSA PRIVATE KEY-----\n",
    "rcCacertdata": "",
    "rcLeftprivkeydata": "",
    "rcCountry": "",
    "rcState": "",
    "rcLocality": "",
    "rcOrganization": "",
    "rcOrganizationalUnit": "",
    "rcCommonName": "",
    "rcKeybits": 0,
    "rcSelfsign": 1,
    "rcDays": 0,
    "rcSelfcreatedkey": 1,
    "isRsaCertUpdated": true
}























{
    "ipsecTunnel": {
        "index": 0,
        "tunnelName": "BaseTunnel",
        "localNetworkInfo": "192.168.30.0/24,192.168.40.0/24",
        "localExternalIp": "71.1.1.2",
        "remoteNetworkInfo": "50.50.50.20/24,50.50.50.10/24",
        "remoteExternalIp": "20.20.20.2",
        "encryptionAlgorithm": "3DES",
        "authenticationAlgorithm": "SHA1",
        "groupName": "",
        "priority": 1,
        "siteDownInterval": 1,
        "keyMethodType": 2,
        "keyInfo": {
            "secretKeyInfo": {
                "skIkeLifetime": 0,
                "skKeyLifetime": 0,
                "skPresharedSecret": "",
                "skRemoteId": "",
                "skLocalId": ""
            },
            "rsaSigKeyInfo": {
                "rskIkeLifetime": 360,
                "rskKeyLifetime": 360,
                "rskLocalRsaId": "@71.1.1.2",
                "rskRemoteRsaId": "@40.40.40.2",
                "rskRemotePublicKeyLength": 788,
                "rskRemotePublicKey": "0sMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApL7BzwuByCFLWqMj2Z0pjcmfUCNaepUAYSynjYHSr4ZEIQSek7BbNsUvpLNXK8cDHbMf+LEdagYZ9r3m7jRERjPyWkaOKhXeyQqs/zOhlIUyJVE9/bQGZbxGVbColTq1hsW9llHBgTjG1qUthlblRO938MGo2wkcHyzhUx4b0xmsNSEL7qlyro4/ueqlDdmztUh/0FwMf5y7W7VYNRUauJjfXfEqwqMbGKJpIjzNPvCdx7UheTcEG6nI1i15ha6LDSdDDD4gFlANdHf2dzLa7SBIS9B0jKNDAygyOGI1N7PYi34sCxYBj8W8NIam61Fc+naty6pOM8zGWo630le0PwIDAQAB"
            },
            "rsaCertsInfo": {
                "rcIkeLifetime": 0,
                "rcKeyLifetime": 0,
                "rcLocalId": "",
                "rcRemoteId": "",
                "rcLeftcertpath": "",
                "rcLeftprivkeypath": "",
                "rcRightcertpath": "",
                "rcCacertpath": "",
                "rcLeftcertdata": "",
                "rcRightcertdata": "",
                "rcCacertdata": "",
                "rcLeftprivkeydata": "",
                "rcCountry": "",
                "rcState": "",
                "rcLocality": "",
                "rcOrganization": "",
                "rcOrganizationalUnit": "",
                "rcCommonName": "",
                "rcKeybits": 0,
                "rcSelfsign": 0,
                "rcDays": 0,
                "rcSelfcreatedkey": 0,
                "isRsaCertUpdated": false
            }
        },
        "customInfo": {
            "enabled": 1,
            "ikePort": 500,
            "udpEncapPort": 1025
        },
        "natTraversal": "FORCED",
        "roadWarrior": false,
        "pfs": true,
        "tcpMss": 580,
        "dpdDelay": 50,
        "dpdTimeout": 12,
        "xauth": false,
        "xauthInfo": [
            {
                "uname": "",
                "passwd": ""
            }
        ],
        "isTemplate": false,
        "isAutoConfigured": false,
        "isBranchToBranch": false,
        "keyName": [
            ""
        ],
        "radiusConfig": {
            "enabled": true,
            "radiusServerConfig": {
                "address": "",
                "secret": "",
                "authPort": 1812,
                "acctPort": 1813
            }
        },
        "diffieHellmanGroupNumber": 5,
        "ikeEncryptionAlgorithm": "AES256",
        "ikeAuthenticationAlgorithm": "MD5",
        "ikeDiffieHellmanGroupNumber": 5,
        "routeBasedIpsecEnabled": true,
        "routeBasedLocalSubnetIp": "64.64.64.2",
        "routeBasedRemoteSubnetIp": "61.61.61.2",
        "tunnelAction": 0,
        "keyExchange": 2,
        "isEap": false,
        "vtiEncapsulationEnabled": false,
        "vtiEncapsulationIp": "",
        "vtiIfaceName": "",
        "certificateName": ""
    },
    "ipsecPingInfo": {
        "isPingEnabled": true,
        "isTunnelEnabled": true,
        "name": "BaseTunnel",
        "leftIp": "10.2.5.173",
        "rightIp": "10.2.5.172",
        "interval": 30,
        "upCount": 3,
        "downCount": 2,
        "action": "NOTIFYRESTART",
        "isSfEnabled": false,
        "sfGroupName": "",
        "sfPriority": 1
    },
    "status": {
        "name": "BaseTunnel",
        "status": 0,
        "isRoadwarrior": false
    }
}