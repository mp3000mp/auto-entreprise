<?php

declare(strict_types=1);

namespace App\Tests\Security;

use Symfony\Bundle\FrameworkBundle\Test\KernelTestCase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Route;
use Symfony\Component\Routing\RouterInterface;
use Symfony\Component\Security\Http\AccessMapInterface;

/**
 * Guard rail on `access_control`: the routes reachable without a full login are exactly the ones
 * listed in PUBLIC. A route added later is protected unless it is listed here, in a reviewed change;
 * a rule broader than meant (a missing `$`) shows up as a public route nobody listed.
 *
 * It reads the access map the firewall uses: no request, no database.
 */
final class AccessControlTest extends KernelTestCase
{
    /**
     * `METHOD path` as the router declares it (ANY: no method restriction). Every addition is a
     * security decision.
     */
    private const PUBLIC = [
        'ANY /api/2fa',
        'ANY /api/ping',
        'GET /api/docs.{_format}',
        'GET /api/logout',
        'POST /api/login',
    ];

    /** Tried in turn for a route parameter until one fits its requirement. */
    private const SAMPLES = ['1', '2026-01-01', '0000000000000000000000000000000000000000000000000000000000000000', 'a'];

    public function testOnlyTheListedRoutesArePublic(): void
    {
        self::bootKernel();
        $router = self::getContainer()->get('router');
        $accessMap = self::getContainer()->get('security.access_map');
        $this->assertInstanceOf(RouterInterface::class, $router);
        $this->assertInstanceOf(AccessMapInterface::class, $accessMap);

        $public = [];
        foreach ($router->getRouteCollection() as $name => $route) {
            $url = $router->generate($name, $this->parameters($name, $route));
            foreach ($route->getMethods() ?: ['ANY'] as $method) {
                if ('HEAD' === $method) {
                    continue;
                }
                [$attributes] = $accessMap->getPatterns(Request::create($url, 'ANY' === $method ? 'GET' : $method));
                if (null === $attributes || \in_array('PUBLIC_ACCESS', $attributes, true)) {
                    $public[] = "{$method} {$route->getPath()}";
                }
            }
        }

        $expected = self::PUBLIC;
        sort($expected);
        sort($public);
        $this->assertSame($expected, $public, 'Public routes differ from PUBLIC: list a route made public on purpose, or tighten the access_control rule that opens it.');
    }

    /** @return array<string, string> a value for each parameter without a default */
    private function parameters(string $name, Route $route): array
    {
        $parameters = [];
        foreach ($route->compile()->getPathVariables() as $variable) {
            if ($route->hasDefault($variable)) {
                continue;
            }
            $requirement = $route->getRequirement($variable) ?? '[^/]+';
            $sample = array_find(self::SAMPLES, static fn (string $s): bool => 1 === preg_match("#^(?:{$requirement})$#", $s));
            $this->assertNotNull($sample, "No sample in SAMPLES fits {{$variable}} of route {$name}: add one.");
            $parameters[$variable] = $sample;
        }

        return $parameters;
    }
}
