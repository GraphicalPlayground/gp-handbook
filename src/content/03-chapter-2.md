---
title: "Chapter 2: Compute Shader Paradigms"
type: chapter
---

With the shift toward GPU-driven pipelines, the majority of culling, sorting, and lighting passes are now handled via Compute Shaders. 

### Thread Group Sizing

When dispatching compute workloads, thread group size is paramount. AMD Wavefronts operate at 64 threads, while NVIDIA Warps operate at 32. To maintain occupancy across hardware, we standardize our 2D dispatches to $8 \times 8$ groups ($64$ threads total).

Here is a standard boilerplate for a tile-based deferred lighting compute pass:

```hlsl
#define THREAD_GROUP_SIZE 8

Texture2D<float4> GBuffer0 : register(t0);
Texture2D<float4> GBuffer1 : register(t1);
RWTexture2D<float4> OutputColor : register(u0);

[numthreads(THREAD_GROUP_SIZE, THREAD_GROUP_SIZE, 1)]
void CSMain(uint3 DispatchThreadID : SV_DispatchThreadID)
{
    uint2 pixelCoord = DispatchThreadID.xy;
    
    // Sample G-Buffer
    float4 baseColor = GBuffer0.Load(int3(pixelCoord, 0));
    float3 normal = normalize(GBuffer1.Load(int3(pixelCoord, 0)).xyz * 2.0 - 1.0);
    
    // Execute Lighting
    float3 result = CalculateDirectionalLight(baseColor.rgb, normal);
    
    OutputColor[pixelCoord] = float4(result, 1.0);
}
```

Ensure memory barriers (`GroupMemoryBarrierWithGroupSync()`) are used strictly when utilizing `groupshared` memory to avoid race conditions.
