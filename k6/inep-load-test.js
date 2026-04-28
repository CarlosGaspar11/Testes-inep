import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  insecureSkipTLSVerify: true,
  stages: [
    { duration: "30s", target: 10 },
    { duration: "1m", target: 10 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<3000"],
    http_req_failed: ["rate<0.01"],
  },
};

export default function () {
  const res = http.get("https://enem.inep.gov.br/participante/#!/inicial");

  check(res, {
    "status é 200": (r) => r.status === 200,
    "tempo abaixo de 3s": (r) => r.timings.duration < 3000,
    "página não está vazia": (r) => r.body && r.body.length > 0,
  });

  sleep(1);
}
