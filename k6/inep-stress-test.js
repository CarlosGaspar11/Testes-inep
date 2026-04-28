import http from "k6/http";
import { check, sleep } from "k6";
import { Rate } from "k6/metrics";

const errorRate = new Rate("errors");

export let options = {
  insecureSkipTLSVerify: true,
  stages: [
    { duration: "10s", target: 10 },
    { duration: "20s", target: 50 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<3000"],
    errors: ["rate<0.1"],
  },
};

export default function () {
  const res = http.get("https://www.gov.br/inep/pt-br");

  const success = check(res, {
    "status 200": (r) => r.status === 200,
    "tempo abaixo de 3s": (r) => r.timings.duration < 3000,
    "página não está vazia": (r) => r.body && r.body.length > 0,
  });

  errorRate.add(!success);
  sleep(1);
}
