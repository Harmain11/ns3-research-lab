# Method and experimental scope

## Model and representation

The public workbench is a small executable demonstration of function-preserving symmetry coding. A bias-free scalar-output tanh network has disjoint sign actions: negate every incoming weight and the outgoing weight of a hidden unit. Since tanh is odd, the real-valued function is unchanged. Each parameter is an 8-bit sign-magnitude word, with numeric value ±m/16, m in [0,127]. Both zero representations are retained as distinct physical words. This is not an IEEE BF16 or FP32 implementation.

## Construction

For k in {3,5}, use respectively 24 or 40 disjoint sign actions with 5 or 6 words per action. The total lengths are 120 and 240 words. Work in GF(256), polynomial 0x11d, evaluation points alpha_i=i+1. Let H[j,i]=w_i alpha_i^j for j=0,...,k-1. Each multiplier w_i must be nonzero. Per disjoint group, prescribe a binary unit syndrome for XOR of the high sign bit on all its words. Solve a k-by-k Vandermonde system with one extra freely chosen nonzero multiplier; search the free multiplier until every pivot is nonzero. Since each pivot is affine in the free value, at most k values can be forbidden unless a pivot is identically zero. Distinct evaluation points imply the interpolation coefficients for the additional point are nonzero. The domain of 255 nonzero values is larger than k. The live certificate explicitly checks every prescribed direction and all multipliers.

The resulting sign-action map spans all 8k syndrome bits. Given initial words c, choose the sign actions corresponding to set bits of Hc; XOR their masks to produce Hc'=0. No additional per-model parity symbols are stored. Public multipliers, layout information, and computation are required.

## Decoder

Any k distinct columns of H are independent; the full field code has minimum distance k+1. With t=(k-1)/2, bounded-distance decoding corrects up to t distinct nonzero word errors, and rejects exactly t+1. For k=3 the decoder determines a single position from s1/s0, then verifies all checks. For k=5 it also solves the two-error recurrence, finds the distinct roots among available locators, solves weighted magnitudes, and verifies all checks. For t+2 and above, miscorrection and undetected corruption are possible. This is not authentication or an adversarial guarantee.

## Matched control

The external baseline uses the same H and decoder, with the original nonzero syndrome as an explicitly trusted reference. Both approaches receive identical location/mask pairs. The raw unprotected model is evaluated without decoding. This isolates the embedded-reference mechanism; it is not a comparison against optimized external ECC or published competing methods. The two code configurations also differ in neural size.

Report exact physical recovery relative to the encoded reference (embedded) or original reference (external), rejected decodes, accepted-but-not-exact outcomes, absolute output drift, and the full injected fault list. Reference weights are held only for measuring outcomes and fixture resets, never used by the embedded decoder.

## Protected learning

The browser learning experiment uses 120 sign-magnitude weights, 120 signed quantized momentum words and a two-byte passive counter. Its joint layout uses three checks, 24 sign dimensions, and 242 words. Momentum updates use an odd magnitude quantizer (zero retains its previous physical sign); weights and momentum transform together. The ordinary and protected runs consume the same deterministic generated regression examples. Each protected checkpoint is decoded before learning, and re-encoded after the update. The cumulative gauge is tracked for evaluation of canonical exactness, not required by the decoder. The step counter participates in protection but does not control the fixed demonstrator update rule.

This is a bounded educational quantized momentum experiment, not a reproduction of NN27-C's FP32 AdamW pretrained fine-tuning. It protects committed numerical states, not the execution process, sample generation, hyperparameters or transient arithmetic. No general learning improvement or runtime advantage is claimed.

## Historical results

NN23–NN27 results shown on the overview are frozen internal historical summaries. The public workbench does not include the original model tensors, full archives, unpublished proofs or raw experimental data. Independent novelty assessment and specialist reproduction remain pending. Public software experiments are separate from the frozen research baseline.
