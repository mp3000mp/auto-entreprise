<?php

declare(strict_types=1);

namespace App\Tests\Entity;

use App\Tests\Controller\AbstractControllerTestCase;

class CostTypeTest extends AbstractControllerTestCase
{
    public function testCostTypeIndex(): void
    {
        $this->loginUser($this->client);

        $this->client->request('GET', '/api/cost_types');
        $this->assertResponseCode(200);
        $jsonResponse = $this->getResponseJson($this->client->getResponse());

        self::assertCount(3, $jsonResponse);
    }
}
